// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Antiga Índia", sub: "da cidade do Indo ao Império Máuria",
    body: `
      <p class="lede">A primeira civilização da Índia surgiu ao longo do ${blue("o rio Indo")}, no que hoje é o Paquistão e o noroeste da Índia. Sua ${red("cidades planejadas")} floresceu de cerca de ${bce(M.INDUS_AGE.from)} a ${bce(M.INDUS_AGE.to)}, na mesma época da Suméria e do Reino Antigo do Egito.</p>
      <p>Mais tarde, ao longo do rio Ganges, vieram as crenças e os modos de vida que se tornaram o <b>hinduísmo</b>, os ensinamentos do <b>Buda</b> e o primeiro império a governar a maior parte do subcontinente: o <b>Império Máuria</b>. Ideias da Índia antiga, incluindo duas das principais religiões do mundo e os números que você escreve todos os dias, se espalharam pela Ásia e além.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'indusland', look: { emp: 0, mon: 0 }, scene: 'map',
    fig: "O subcontinente indiano",
  },
  {
    kicker: '5.1', title: "Uma terra de montanhas, rios e monções", sub: "a geografia do subcontinente",
    body: `
      <p class="lede">A Índia é um <b>subcontinente</b>: uma grande massa de terra, parte da Ásia, separada por montanhas e mar.</p>
      <ul class="rules">
        <li>Ao norte erguem-se os <b>Himalaias</b>, as montanhas mais altas da Terra (o monte Everest tem ${k(M.EVEREST)} metros de altura). Junto com o Hindu Kush, a noroeste, eles isolam a Índia de grande parte da Ásia, embora passagens deixem comerciantes e invasores passar.</li>
        <li>A neve e a chuva das montanhas alimentam dois grandes rios, o <b>Indo</b> e o <b>Ganges</b>. Como o Tigre, o Eufrates e o Nilo, eles transbordam e deixam um limo fértil.</li>
        <li>O ano da Índia é moldado pela <b>monção</b>, um vento que muda de direção com as estações. No verão, ${blue("ventos úmidos vindos do oceano")} trazem chuva forte de junho a setembro. No inverno, ventos secos sopram da terra.</li>
      </ul>
      <p>Os agricultores dependiam da monção de verão. Se ela chegava tarde ou trazia pouca chuva, as plantações fracassavam; se trazia chuva demais, os rios transbordavam.</p>`,
    cam: { target: camAt(78, 21), az: 0, el: 62, dist: 58 }, lit: 'monsoon', look: { emp: 0, mon: 1 }, scene: 'map',
    fig: "As monções",
  },
  {
    kicker: '5.2', title: "Cidades do Indo", sub: "Harappa e Mohenjo-Daro",
    body: `
      <p class="lede">Arqueólogos encontraram mais de mil povoados no vale do Indo, de aldeias a cidades. Duas das maiores, Harappa e Mohenjo-Daro, foram escavadas pela primeira vez por arqueólogos na década de 1920.</p>
      <ul class="rules">
        <li>As cidades eram cuidadosamente <b>planejadas</b>. Largas ruas principais se cruzavam em grade, e casas de tijolo cozido de tamanho padrão ficavam ao longo delas.</li>
        <li>Muitas casas tinham banheiro e poço. ${red("Esgotos cobertos")} sob as ruas levavam embora a água usada, um sistema melhor que o de muitas cidades milhares de anos depois.</li>
        <li>Uma <b>cidadela</b> elevada abrigava grandes edifícios públicos, como o ${blue("Grande Banho")}, uma piscina de tijolos à prova d’água.</li>
        <li>Os comerciantes usavam pesos padronizados e selos de argila carimbados, e comerciavam até a Mesopotâmia.</li>
      </ul>
      <p>Mohenjo-Daro pode ter abrigado ${k(M.MOHENJO_POP)} pessoas. O povo do Indo escrevia com cerca de ${M.SCRIPT_SIGNS} sinais, mas ninguém ainda aprendeu a ler essa escrita, então muito sobre eles continua sendo um mistério, inclusive por que suas cidades foram abandonadas depois de cerca de ${bce(M.INDUS_AGE.to)}. Rios que mudaram de curso e longas secas podem ter contribuído.</p>`,
    cam: { target: [ST.city + 1.8, 0, 0], az: -12, el: 44, dist: 40 }, lit: 'drains', look: { emp: 0, mon: 0 }, scene: 'city',
    fig: "Uma cidade planejada",
  },
  {
    kicker: '5.3', title: "A era védica e o hinduísmo", sub: "os Vedas, os varnas e o ciclo do renascimento",
    body: `
      <p class="lede">Os historiadores pensam que, a partir de cerca de ${bce(M.VEDIC)}, pessoas que se chamavam de arianos se estabeleceram no norte da Índia. Seus hinos sagrados, os <b>Vedas</b>, foram transmitidos de memória por séculos antes de serem escritos em <b>sânscrito</b>. O mais antigo é o Rig Veda.</p>
      <p>A sociedade védica era dividida em quatro grupos chamados <b>varnas</b>:</p>
      ${rows(['varna', "trabalho tradicional"], M.VARNAS)}
      <p>Com o tempo, as pessoas também nasciam em muitos grupos menores chamados <i>jati</i>, que definiam seu trabalho e com quem podiam se casar. Mais tarde, os europeus chamaram isso de <b>sistema de castas</b>. Algumas pessoas ficavam totalmente fora dos varnas e eram tratadas como “intocáveis”. A constituição da Índia proibiu a intocabilidade em ${M.UNTOUCH_BAN}.</p>
      <p>As crenças védicas se tornaram o <b>hinduísmo</b>, hoje a religião de mais de um bilhão de pessoas:</p>
      ${rows(['idea', 'meaning'], M.BELIEFS)}`,
    cam: { target: [ST.ideas - 6, 0.4, 0], az: 0, el: 40, dist: 17 }, lit: 'soul', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "O ciclo do renascimento",
  },
  {
    kicker: '5.4', title: "O Buda e seus ensinamentos", sub: "as Quatro Nobres Verdades e o Caminho Óctuplo",
    body: `
      <p class="lede">Segundo a tradição, Sidarta Gautama nasceu príncipe, no sopé do Himalaia, nos anos 500 ou 400 a.C. (os historiadores discutem as datas). Perturbado pelo sofrimento que via, deixou o palácio para buscar a causa dele.</p>
      <p>Depois de anos de busca, meditou debaixo de uma árvore em Bodh Gaya e alcançou a <b>iluminação</b>: uma compreensão profunda da vida. Dali em diante, foi chamado de <b>Buda</b>, “o iluminado”. Ele ensinou as <b>Quatro Nobres Verdades</b>:</p>
      <ol>${M.TRUTHS.map(t => `<li>${t}</li>`).join('')}</ol>
      <p>O ${red("Caminho Óctuplo")} é ${M.PATH8.join(', ')}. Seguir esse “caminho do meio”, entre o luxo e a dura privação, leva ao <b>nirvana</b>: o fim do sofrimento e a liberdade do ciclo do renascimento.</p>
      <p>O Buda ensinou que qualquer pessoa, de qualquer varna, podia alcançar a iluminação. O budismo se espalhou pela Índia e depois pelo Sri Lanka, pelo Sudeste Asiático, pela China, pela Coreia e pelo Japão.</p>`,
    cam: { target: [ST.ideas + 3, 2.0, 0.5], az: 0, el: 14, dist: 22 }, lit: 'spoke', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "A roda do ensinamento",
  },
  {
    kicker: '5.5', title: "O Império Máuria", sub: "Chandragupta e Ashoka",
    body: `
      <p class="lede">Por volta de ${bce(M.MAURYA.from)}, <b>Chandragupta Máurya</b> tomou o reino de Magadha, no Ganges, e começou a conquistar o norte da Índia. O ${red("Império Máuria")} foi o primeiro a governar a maior parte do subcontinente, a partir de sua capital, Pataliputra.</p>
      <p>Seu neto <b>Ashoka</b> (governou por volta de ${bce(M.ASHOKA.from)}–${bce(M.ASHOKA.to)}) primeiro ampliou o império pela guerra. Depois de conquistar Kalinga, por volta de ${bce(M.ASHOKA.kalinga)}, escreveu que ${k(M.ASHOKA.killed)} pessoas haviam sido mortas. Cheio de remorso, voltou-se para o budismo.</p>
      <ul class="rules">
        <li>Mandou gravar suas ideias como ${blue('edicts')} em rochas e pilares por todo o império, pedindo bondade, honestidade, respeito por todas as religiões e cuidado com os animais.</li>
        <li>Construiu estradas com poços e casas de descanso e ofereceu cuidados médicos a pessoas e animais.</li>
        <li>Enviou professores budistas ao exterior, incluindo, segundo a tradição, seu filho ao Sri Lanka.</li>
      </ul>
      <p>Os leões do alto de um de seus pilares são hoje o emblema nacional da Índia. O império se desfez cerca de 50 anos depois da morte dele, por volta de ${bce(M.MAURYA.to)}.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'maurya', look: { emp: 1, mon: 0 }, scene: 'map',
    fig: "O Império Máuria cresce",
  },
  {
    kicker: '5.6', title: "A era de ouro dos Gupta", sub: "números, ciência e arte",
    body: `
      <p class="lede">Depois de séculos de divisão, o <b>Império Gupta</b> uniu o norte da Índia de novo, de cerca de ${M.GUPTA.from} a ${M.GUPTA.to} d.C. Sua paz e seu comércio trouxeram uma <b>era de ouro</b> do saber e da arte.</p>
      <ul class="rules">
        <li>Os matemáticos indianos usavam o <b>valor posicional</b>: nove algarismos e um sinal para ${red('zero')}, em que o valor de um algarismo depende de sua posição. O zero guarda uma posição vazia, e por isso 205 não se lê como 25. Brahmagupta estabeleceu regras para calcular com o zero em ${M.BRAHMAGUPTA} d.C.</li>
        <li>Esses numerais se espalharam para o mundo islâmico e depois para a Europa. Nós os chamamos de <b>algarismos indo-arábicos</b>, e são os que você usa.</li>
        <li>O astrônomo <b>Aryabhata</b> (nascido em ${M.ARYABHATA.born} d.C.) escreveu que a Terra gira em torno do próprio eixo, explicou os eclipses e deu para pi o valor de cerca de 3.1416.</li>
        <li>Escritores como Kalidasa escreveram peças e poemas em sânscrito.</li>
      </ul>`,
    cam: { target: [ST.ideas + 12.5, 0.9, 0.4], az: 0, el: 26, dist: 14 }, lit: 'zero', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Um zero guarda a posição",
  },
];

export const PLATES = {
  land: { text: "Sul da Ásia: o subcontinente indiano, entre o mar da Arábia e a baía de Bengala.", facts: () => [] },
  himalaya: { text: "Os Himalaias: as montanhas mais altas da Terra, uma muralha ao norte da Índia.", facts: () => [["pico mais alto", `Monte Everest, ${k(M.EVEREST)} m`]] },
  rivers: { text: "O Indo corre para o mar da Arábia, o Ganges para a baía de Bengala. Ambos carregam água do degelo e limo do Himalaia.", facts: () => [] },
  indusland: { text: "As terras da civilização do Indo (contorno simplificado).", facts: () => [["cidades maduras", `cerca de ${bce(M.INDUS_AGE.from)}–${bce(M.INDUS_AGE.to)}`]] },
  places: { text: "Alguns lugares da Índia antiga.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  monsoon: { text: "A monção: no verão, ventos úmidos vindos do oceano; no inverno, ventos secos vindos da terra.", facts: s => [['now', M.monStep(s.c)]] },
  maurya: { text: "O Império Máuria, se espalhando a partir de Magadha, no Ganges (contorno simplificado).", facts: s => [['year', bce(Math.round(M.mauryaYear(s.c)))], ['ruler', M.rulerAt(M.mauryaYear(s.c))]] },
  edicts: { text: "Alguns dos lugares onde os éditos de Ashoka foram gravados, em rochas e pilares.", facts: () => M.EDICTS.map(([, , nm]) => [nm, '']) },
  houses: { text: "Casas de tijolo cozido de tamanho padrão, muitas com banheiro e poço.", facts: () => [] },
  drains: { text: "Esgotos cobertos: canais de tijolo sob as ruas levavam a água usada para fora da cidade.", facts: () => [] },
  citadel: { text: "A cidadela: uma plataforma alta de tijolos com grandes edifícios públicos.", facts: () => [] },
  bath: { text: "O Grande Banho de Mohenjo-Daro: uma piscina de tijolos vedada com piche, talvez usada para banhos religiosos.", facts: () => [] },
  people: { text: "Moradores caminhando pelas ruas retas de uma cidade planejada.", facts: () => [["O povo de Mohenjo-Daro", `perhaps ${k(M.MOHENJO_POP)}`]] },
  samsara: { text: "Samsara: o ciclo de nascimento, morte e renascimento.", facts: s => [['now', M.ringStep(s.c)]] },
  soul: { text: "A alma, ou atman. Os hindus acreditam que o carma, o efeito das ações de cada um, molda cada nova vida, até que a alma seja libertada (moksha).", facts: s => [['now', M.ringStep(s.c)]] },
  wheel: { text: "A roda do dharma, símbolo do ensinamento do Buda: seus oito raios são o Caminho Óctuplo.", facts: () => M.PATH8.map((p, i) => [`${i + 1}`, p]) },
  spoke: { text: "Uma etapa do Caminho Óctuplo.", facts: s => [['step', M.PATH8[M.spoke(s.c)]]] },
  stupa: { text: "Um estupa: um santuário budista em forma de cúpula que guarda relíquias. Ashoka construiu muitos, como em Sanchi.", facts: () => [] },
  placevalue: { text: "Valor posicional: cada coluna vale dez vezes a que está à sua direita.", facts: s => { const n = M.numNow(s.c), d = M.digits(n); return [['number', `${n}`], ["milhares, centenas, dezenas, unidades", d.join(', ')]]; } },
  zero: { text: "Zero: um sinal de que uma posição está vazia.", facts: s => [['number', `${M.numNow(s.c)}`]] },
};
