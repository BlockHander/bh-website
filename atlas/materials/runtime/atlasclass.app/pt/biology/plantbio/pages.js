// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const sg = (x, n = 1) => (x > 1e-9 ? '+' : '') + f(x, n);
const r0 = x => f(x, 0);
const { R, TK } = M;
const TAU = 2 * Math.PI;

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Transporte nas plantas e potencial hídrico", sub: "xilema, floema e a tração da evaporação",
    body: `
      <p class="lede">Uma planta não tem coração, mas leva a água das raízes até folhas a dezenas de metros de altura e envia açúcar para onde ele for necessário.</p>
      <p>Dois tecidos fazem o transporte. O <b>xilema</b> leva água e íons minerais das raízes para cima (azul na figura). O <b>floema</b> leva açúcar, na forma de sacarose, do lugar onde é produzido ou armazenado até onde é usado (vermelho), para cima até a gema em crescimento e para baixo até as raízes.</p>
      <p>Nenhum dos dois usa uma bomba no sentido animal. A água é puxada de cima, pela evaporação nas folhas. A seiva do floema é empurrada de cima, pela pressão que se forma onde o açúcar é carregado.</p>
      <p>Este capítulo acompanha a água pelo xilema, pela folha e pelos tecidos do caule e da raiz; depois o açúcar pelo floema; e então o <b>potencial hídrico</b>, a grandeza que decide para onde a água se move em todos os casos.</p>`,
    cam: { target: [ST.plant, 0.6, 0], az: 14, el: 8, dist: 31 }, lit: 'water', look: {}, scene: 'plant',
    fig: "A água sobe, o açúcar vai nos dois sentidos",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Vasos do xilema", sub: "tubos mortos feitos para água sob tensão",
    body: `
      <p class="lede">Um vaso do xilema é uma coluna de células que morreram e se esvaziaram, deixando as paredes como um longo tubo.</p>
      <table class="data">
        <tr><th>característica</th><th>por que ajuda</th></tr>
        <tr><td>paredes terminais dissolvidas</td><td>um tubo contínuo da raiz à folha, de modo que a coluna de água é ininterrupta</td></tr>
        <tr><td>sem citoplasma nem núcleo (mortas)</td><td>nada atrapalha o fluxo; o próprio vaso não gasta energia</td></tr>
        <tr><td>paredes espessadas com <b>lignina</b> em anéis ou espirais</td><td>rígidas: as paredes não colapsam para dentro quando a água está sob tensão; anéis e espirais ainda deixam um caule jovem se alongar</td></tr>
        <tr><td><b>pontoações</b>: falhas na lignina</td><td>a água passa para o lado, para o vaso seguinte e para fora, até as células da folha</td></tr>
        <tr><td>estreito: cerca de ${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm de diâmetro</td><td>a adesão à parede sustenta mais da coluna em um tubo estreito</td></tr>
      </table>
      <p>A lignina é um polímero duro e impermeável depositado na parede de celulose. É o que torna a madeira lenhosa.</p>
      <p>O fluxo no xilema tem um só sentido: para cima, das raízes às folhas. Na figura, a coluna (azul) sobe por ${M.XYL.elements} elementos de vaso, passando pelas bordas onde ficavam suas paredes terminais.</p>
      <p>As coníferas e as samambaias transportam água em <b>traqueídes</b>: células mortas mais estreitas, com extremidades afiladas e com pontoações, de modo que a água passa de uma para a seguinte pelas pontoações.</p>`,
    cam: { target: [ST.xylem + 0.3, 0, 0], az: 10, el: 10, dist: 27 }, lit: 'lignin', look: {}, scene: 'xylem',
    fig: "Um vaso do xilema, aberto",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Transpiração", sub: "a folha perde água para ganhar dióxido de carbono",
    body: `
      <p class="lede">A <b>transpiração</b> é a perda de vapor de água pelas folhas e pelos caules de uma planta. É o preço da fotossíntese: os estômatos que deixam o CO<sub>2</sub> entrar também deixam a água sair.</p>
      <p>Dentro da folha, a água <b>evapora</b> das paredes celulares úmidas do mesofilo esponjoso para os espaços de ar. Os espaços de ar estão saturados, o ar de fora em geral não, então o vapor <b>se difunde</b> para fora pelos estômatos abertos. A água retirada do xilema das nervuras, através das paredes celulares, a repõe.</p>
      <p>A <b>cutícula</b> cerosa impede a maior parte da evaporação pelo resto da superfície. As <b>células-guarda</b> abrem e fecham cada estômato, mais abertos com luz, fechados na seca (o estômato da figura abre e estreita).</p>
      <table class="data">
        <tr><th>fator</th><th>taxa</th><th>porque</th></tr>
        ${M.FACTORS.map(([a, d, w]) => `<tr><td>${a} aumenta</td><td>${d === 'up' ? 'rises' : 'falls'}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p><b>Medindo.</b> Um <b>potômetro</b> mede a água que um ramo cortado absorve, que é próxima da que ele perde. Uma bolha de ar em um tubo capilar se move conforme a água é puxada.</p>
      <p><b>Exemplo.</b> A bolha se move ${M.POTO.dist} mm em ${M.POTO.min} minutos ao longo de um capilar de raio ${M.POTO.r} mm. O volume absorvido é um cilindro:</p>
      <div class="eq">${tex(String.raw`V = \pi r^2 L = \pi(${M.POTO.r})^2(${M.POTO.dist}) = ${M.POTO_VOL.toFixed(1)}\ \text{mm}^3`)}</div>
      <p>portanto, a taxa é ${M.POTO_VOL.toFixed(1)} ÷ ${M.POTO.min} = ${f(M.POTO_RATE)} mm<sup>3</sup> (µL) por minuto. Repetir com um ventilador, uma lâmpada ou um saco plástico sobre o ramo testa cada fator.</p>`,
    cam: { target: [ST.leaf + 0.3, -0.6, 0], az: 10, el: 12, dist: 41 }, lit: 'vapor', look: {}, scene: 'leaf',
    fig: "Uma folha em corte",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Coesão e tensão", sub: "água puxada de cima",
    body: `
      <p class="lede">A evaporação na folha puxa a água no xilema, e a tração chega até as raízes, porque a água se mantém coesa.</p>
      <p><b>Tensão.</b> Conforme a água evapora das paredes celulares da folha, mais é retirada do xilema para repô-la. A água no xilema fica sob <b>tensão</b>: uma pressão negativa, uma tração.</p>
      <p><b>Coesão.</b> As moléculas de água são polares e formam ligações de hidrogênio entre si, de modo que a coluna se mantém unida e a tração é transmitida por ela. A cadeia de moléculas da figura sobe um espaçamento a cada ${M.COH.run} s.</p>
      <p><b>Adesão.</b> A água também forma ligações de hidrogênio com a celulose e a lignina hidrofílicas das paredes, o que ajuda a sustentar a coluna e puxa água pelas paredes das células da folha.</p>
      <p>A planta não gasta ATP nisso: a energia é a do Sol, evaporando a água. As paredes lignificadas importam aqui, pois sob tensão um tubo mole seria achatado por sucção.</p>
      <p>O potencial hídrico, Ψ (a última página do capítulo), cai a cada etapa do solo ao ar, e a água se move descendo essa ladeira:</p>
      <table class="data">
        <tr>${M.PATH.map(([n]) => `<th>${n}</th>`).join('')}<th>ar, ${Math.round(M.RH * 100)}% de umidade</th></tr>
        <tr>${M.PATH.map(([, v]) => `<td>${f(v, 1)} MPa</td>`).join('')}<td>${f(M.PSI_AIR, 0)} MPa</td></tr>
      </table>
      <p>A maior queda é da folha para o ar, e é por isso que a evaporação move o fluxo. (Os valores do solo à folha são típicos; o do ar é calculado a partir da sua umidade.)</p>
      <p><b>Quão forte é a tração?</b> Sustentar uma coluna de água exige ${f(1 / M.MPA_HEIGHT * 100, 3)} MPa a cada 100 m (1 MPa sustenta ${r0(M.MPA_HEIGHT)} m). A árvore viva mais alta, com cerca de ${M.TREE} m, precisa de uma tensão de pelo menos ${f(M.TREE_MPA)} MPa no topo só para vencer a gravidade.</p>`,
    cam: { target: [ST.coh - 0.1, 0, 0], az: 4, el: 6, dist: 37 }, lit: 'chain', look: {}, scene: 'coh',
    fig: "Uma coluna mantida pela coesão",
  },
  {
    kicker: "B3.2 · IB Biology", title: "O caule em corte", sub: "um anel de feixes vasculares",
    body: `
      <p class="lede">Corte um caule jovem de uma dicotiledônea (uma planta com flores de folhas largas) transversalmente, e o xilema e o floema aparecem juntos em <b>feixes vasculares</b>, dispostos em anel.</p>
      <table class="data">
        <tr><th>tecido</th><th>onde</th><th>função</th></tr>
        <tr><td>epiderme</td><td>a camada externa, com uma célula de espessura</td><td>proteção; uma cutícula cerosa reduz a perda de água</td></tr>
        <tr><td>córtex</td><td>entre a epiderme e os feixes</td><td>preenchimento, sustentação, armazenamento</td></tr>
        <tr><td>floema</td><td>o lado externo de cada feixe</td><td>transporta a seiva: sacarose, aminoácidos</td></tr>
        <tr><td>câmbio</td><td>entre o floema e o xilema</td><td>células em divisão que produzem novo xilema e floema</td></tr>
        <tr><td>xilema</td><td>o lado interno de cada feixe</td><td>leva água e íons para cima; sua lignina também sustenta o caule</td></tr>
        <tr><td>medula</td><td>o centro</td><td>preenchimento e armazenamento</td></tr>
      </table>
      <p>A figura tem ${M.STEM.bundles} feixes: xilema em azul, floema em vermelho. A água sobe pelo xilema; a seiva do floema se move nos dois sentidos.</p>
      <p>Um anel de feixes perto da parte externa resiste à flexão, como um tubo oco. Em uma raiz, o arranjo é diferente: o xilema fica no meio (próxima página), o que resiste à tração.</p>
      <p><b>Desenhando um diagrama de plano.</b> Mostre apenas os contornos dos tecidos, não as células individuais; mantenha as proporções; faça linhas simples e nítidas e use linhas retas para as legendas.</p>`,
    cam: { target: [ST.stem, -0.8, 0], az: 16, el: 38, dist: 33 }, lit: 'sxylem', look: {}, scene: 'stem',
    fig: "Um caule de dicotiledônea, corte transversal",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "Raízes e pressão radicular", sub: "bombeamento de íons para empurrar a água para cima",
    body: `
      <p class="lede">Uma raiz absorve água e íons minerais do solo. Ela também pode empurrar a água para cima pelo xilema, a partir de baixo: a <b>pressão radicular</b>.</p>
      <p><b>A raiz em corte.</b> A <b>epiderme</b> forma <b>pelos radiculares</b>, extensões longas e finas que multiplicam a superfície em contato com a água do solo. Por dentro há um <b>córtex</b> largo. Depois um anel de <b>endoderme</b>, cuja estria de Caspary impermeável obriga a água e os íons a passar pelas suas células, que controlam o que entra. No centro, o <b>xilema</b> forma uma estrela, com <b>floema</b> entre seus braços.</p>
      <p><b>Absorção.</b> Íons minerais como nitrato e potássio são absorvidos pelas células dos pelos radiculares por transporte ativo, contra o gradiente de concentração, gastando ATP. Isso reduz o potencial hídrico no interior, e a água segue por osmose.</p>
      <p><b>Pressão radicular.</b> As células em volta do xilema bombeiam ativamente íons minerais para dentro dele. A seiva do xilema passa a ter um potencial hídrico menor que o das células em volta, e a água entra por osmose. A água só tem um caminho, para cima, e por isso cria uma pressão positiva.</p>
      <table class="data">
        <tr><th>etapa</th><th></th></tr>
        ${M.ROOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>A pressão radicular importa quando a transpiração é lenta: à noite, em ar muito úmido e na primavera, antes de as folhas se abrirem. Ela pode empurrar água para fora pelas bordas das folhas, em gotas (<b>gutação</b>).</p>
      <p>Uma pressão radicular típica de ${M.ROOT.pressure} MPa só poderia sustentar uma coluna de ${r0(M.ROOT_H)} m de altura, ignorando o atrito. As árvores altas dependem da coesão e da tensão.</p>`,
    cam: { target: [ST.root + 1.3, 0.8, 0], az: 0, el: 6, dist: 36 }, lit: 'ions', look: {}, scene: 'root',
    fig: "Uma raiz de dicotiledônea, corte transversal",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "Floema", sub: "tubos crivados e células companheiras",
    body: `
      <p class="lede">O floema transporta açúcares e outros compostos orgânicos em um tubo vivo, formado por dois tipos de célula que trabalham em dupla.</p>
      <p>Os <b>elementos de tubo crivado</b> se unem pelas pontas em tubos crivados. Cada um está vivo, mas, na maturidade, perdeu o núcleo, os ribossomos e a maioria das organelas, mantendo uma fina camada de citoplasma junto à parede. Isso deixa o lúmen livre para a seiva fluir.</p>
      <p>Suas paredes terminais são as <b>placas crivadas</b>, perfuradas por poros grandes. A seiva flui pelos poros de um elemento para o seguinte. Quando o floema é danificado, os poros são rapidamente vedados (com o polissacarídeo calose), para que a seiva não se perca.</p>
      <p>Cada elemento de tubo crivado tem uma <b>célula companheira</b> ao lado. A célula companheira mantém o núcleo, os ribossomos e muitas mitocôndrias, e fornece proteínas e ATP ao elemento de tubo crivado. Suas mitocôndrias dão energia ao <b>carregamento ativo</b> da sacarose.</p>
      <p>Os dois são unidos por muitos <b>plasmodesmos</b>, canais pela parede onde o citoplasma de ambos é contínuo, de modo que a sacarose e as proteínas passam de um para o outro.</p>
      <table class="data">
        <tr><th></th><th>vaso do xilema</th><th>tubo crivado</th></tr>
        <tr><td>células</td><td>mortas</td><td>vivas, sem núcleo</td></tr>
        <tr><td>paredes terminais</td><td>ausentes</td><td>placas crivadas</td></tr>
        <tr><td>transporta</td><td>água, íons minerais</td><td>sacarose, aminoácidos, hormônios</td></tr>
        <tr><td>sentido</td><td>só para cima</td><td>para cima ou para baixo, da fonte ao dreno</td></tr>
        <tr><td>movido por</td><td>tensão (e pressão radicular)</td><td>pressão do carregamento ativo</td></tr>
      </table>`,
    cam: { target: [ST.phloem + 0.6, 0, 0], az: 14, el: 10, dist: 28 }, lit: 'companion', look: {}, scene: 'phloem',
    fig: "Tubos crivados e células companheiras",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "Translocação", sub: "fluxo em massa da fonte ao dreno",
    body: `
      <p class="lede">A <b>translocação</b> é o movimento da seiva pelo floema, de uma <b>fonte</b>, onde o açúcar é produzido ou liberado, a um <b>dreno</b>, onde ele é usado ou armazenado.</p>
      <p>Fontes: folhas que fazem fotossíntese e órgãos de reserva (um tubérculo de batata, uma raiz de beterraba) quando liberam o que guardaram. Drenos: raízes, brotos em crescimento, flores, frutos, sementes e órgãos de reserva enquanto se enchem. Um tubérculo é um dreno no verão e uma fonte na primavera seguinte.</p>
      <table class="data">
        <tr><th>etapa</th><th></th></tr>
        ${M.FLOW_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Na fonte</b>, as células companheiras bombeiam H<sup>+</sup> para fora com ATP; o H<sup>+</sup> volta a entrar por proteínas cotransportadoras que levam a sacarose junto, contra o seu gradiente. A sacarose passa para os tubos crivados pelos plasmodesmos. Seu potencial de soluto é muito baixo, então a água entra por osmose vinda do xilema vizinho, aumentando a pressão.</p>
      <p><b>No dreno</b>, a sacarose é descarregada e usada na respiração ou transformada em amido. O potencial hídrico ali aumenta, a água sai para o xilema e a pressão é menor.</p>
      <p>A seiva se move por <b>fluxo em massa</b>, da pressão alta para a baixa, levando tudo o que está dissolvido nela. Valores ilustrativos, em MPa:</p>
      <table class="data">
        <tr><th>floema</th><th>Ψ<sub>s</sub></th><th>Ψ<sub>p</sub></th><th>Ψ</th><th>xilema ao lado</th></tr>
        <tr><td>extremo da fonte</td><td>${f(M.SRC.psiS, 1)}</td><td>${sg(M.SRC.psiP)}</td><td>${f(M.SRC_PSI, 1)}</td><td>${f(M.SRC.xylem, 1)}</td></tr>
        <tr><td>extremo do dreno</td><td>${f(M.SNK.psiS, 1)}</td><td>${sg(M.SNK.psiP)}</td><td>${f(M.SNK_PSI, 1)}</td><td>${f(M.SNK.xylem, 1)}</td></tr>
      </table>
      <p>Na fonte, o Ψ do floema (${f(M.SRC_PSI, 1)}) está abaixo do do xilema (${f(M.SRC.xylem, 1)}), então a água entra; no dreno, está acima (${f(M.SNK_PSI, 1)} contra ${f(M.SNK.xylem, 1)}), então a água sai. A diferença de pressão que move o fluxo é ${f(M.SRC.psiP, 1)} − ${f(M.SNK.psiP, 1)} = ${f(M.DRIVE, 1)} MPa.</p>
      <p><b>Velocidade.</b> Uma folha que recebe <sup>14</sup>CO<sub>2</sub> produz sacarose marcada; o marcador é detectado a ${M.TRACER.dist} m caule abaixo ${M.TRACER.min} minutos depois: ${M.TRACER.dist} ÷ (${M.TRACER.min}/60) = ${f(M.TRACER_RATE)} m por hora. Os pulgões, cujas peças bucais perfuram um único tubo crivado, mostram que a seiva está sob pressão: cortado de um pulgão que se alimenta, o estilete continua vertendo seiva.</p>`,
    cam: { target: [ST.flow - 1.3, 0, 0], az: 6, el: 6, dist: 32 }, lit: 'sucrose', look: {}, scene: 'flow',
    fig: "Fonte, floema, dreno",
  },
  {
    kicker: "D2.3 · IB Biology", title: "Osmose e tonicidade", sub: "a água se move para onde há mais soluto",
    body: `
      <p class="lede">A água é um solvente: solutos polares e carregados se dissolvem nela porque as moléculas de água se agrupam em volta deles, presas por ligações de hidrogênio ou atraídas pela carga (<b>solvatação</b>).</p>
      <p>A <b>osmose</b> é o movimento líquido de água através de uma membrana parcialmente permeável, de uma região de menor concentração de soluto para uma de maior. Os solutos que não atravessam a membrana decidem o sentido.</p>
      <p>Em comparação com uma célula, uma solução é <b>hipotônica</b> (menor concentração de soluto: a água entra na célula), <b>isotônica</b> (a mesma: sem movimento líquido) ou <b>hipertônica</b> (maior: a água sai). Na figura, o banho varia de ${M.TON.lo} M a ${M.TON.hi} M em torno dos ${M.TON.C0} M das células.</p>
      <table class="data">
        <tr><th></th><th>hipotônica</th><th>hipertônica</th></tr>
        <tr><td>célula sem parede (hemácia)</td><td>incha e pode estourar</td><td>encolhe e enruga</td></tr>
        <tr><td>célula com parede (célula vegetal)</td><td>incha até a parede empurrar de volta: <b>túrgida</b></td><td>o protoplasto se afasta da parede: <b>plasmólise</b></td></tr>
      </table>
      <p>Uma célula vegetal em solução isotônica fica <b>flácida</b>: sem ganho de água, sem empurrão na parede. As células túrgidas sustentam folhas e caules moles; uma planta murcha quando elas ficam flácidas.</p>
      <p>As células animais não têm parede, então o meio em volta delas precisa ser mantido isotônico: o plasma sanguíneo e o líquido dos tecidos são regulados para que as células nem inchem nem encolham. Os protistas de água doce, sempre em água hipotônica, bombeiam o excesso para fora com vacúolos contráteis.</p>
      <p><b>Na medicina</b>, os líquidos que tocam os tecidos são isotônicos. O soro fisiológico, NaCl a ${M.SALINE}%, é ${f(M.SALINE_M, 3)} mol/L; cada NaCl dá dois íons, ${f(M.SALINE_OSM, 2)} mol/L de partículas, cerca do valor do plasma sanguíneo. É usado em gotejamentos intravenosos, na lavagem de feridas e olhos, e os órgãos para transplante são mantidos em solução isotônica fria.</p>`,
    cam: { target: [ST.ton, 0, 0], az: 6, el: 8, dist: 37 }, lit: 'proto', look: {}, scene: 'ton',
    fig: "Duas células em um banho que muda",
  },
  {
    kicker: "D2.3 · IB Biology", title: "Movimento da água nos tecidos", sub: "cilindros de batata em uma série de sacarose",
    body: `
      <p class="lede">Um experimento clássico encontra a concentração de soluto com a qual um tecido vegetal está em equilíbrio.</p>
      <p><b>Método.</b> Corte cilindros iguais de batata com um furador de rolha, seque-os com papel e pese-os. Coloque cada um em uma concentração diferente de sacarose pelo mesmo tempo, à mesma temperatura, depois seque e pese de novo. Calcule a variação percentual da massa:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{\text{final} - \text{initial}}{\text{initial}} \times 100`)}</div>
      <p>Variação percentual, e não gramas, porque os cilindros começam com massas ligeiramente diferentes. Use vários cilindros em cada concentração e tire a média.</p>
      <table class="data">
        <tr><th>sacarose (M)</th>${M.POT.C.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>variação média (%)</th>${M.POT.pct.map(p => `<td>${sg(p)}</td>`).join('')}</tr>
      </table>
      <p>(Dados hipotéticos de uma turma.) Em soluções diluídas, o tecido ganha água por osmose; nas concentradas, perde água. A reta de melhor ajuste é</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = ${f(M.POT_INT)} ${M.POT_SLOPE < 0 ? '-' : '+'} ${f(Math.abs(M.POT_SLOPE), 1)}\,C`)}</div>
      <p>Ela cruza o zero em <i>C</i> = ${f(M.POT_INT)} ÷ ${f(Math.abs(M.POT_SLOPE), 1)} = <b>${f(M.POT_X0)} M</b>. Uma solução com essa concentração é isotônica em relação às células da batata: sem movimento líquido de água.</p>
      <p><b>Exemplo.</b> Um cilindro de ${f(M.POT_MASS)} g em sacarose a ${M.POT.C[6]} M perde ${f(-M.POT.pct[6], 1)}% da massa: ${f(M.POT_MASS * -M.POT.pct[6] / 100)} g, ficando com ${f(M.POT_MASS * (1 + M.POT.pct[6] / 100))} g.</p>
      <p>Variáveis controladas: a batata, o tamanho dos cilindros, o tempo, a temperatura e a secagem. Secar demais ou de menos é a fonte de erro mais comum.</p>`,
    cam: { target: [ST.potato - 0.4, 1.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pcross', look: {}, scene: 'potato',
    fig: "Variação de massa em função da concentração",
  },
  {
    kicker: "D2.3 · IB Biology HL", title: "Potencial hídrico", sub: "Ψ = Ψs + Ψp",
    body: `
      <p class="lede">O <b>potencial hídrico</b>, Ψ (psi), é a energia potencial da água por unidade de volume, medida em relação à água pura à pressão atmosférica, à qual se dá Ψ = 0. Sua unidade é o quilopascal (kPa) ou o megapascal (MPa).</p>
      <p>A água sempre se move do potencial hídrico maior para o menor. Duas coisas definem o Ψ:</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p`)}</div>
      <p><b>Potencial de soluto</b> Ψ<sub>s</sub>: os solutos dissolvidos prendem a água e reduzem seu potencial, então Ψ<sub>s</sub> é zero para água pura e negativo para qualquer solução; quanto mais soluto, mais negativo. <b>Potencial de pressão</b> Ψ<sub>p</sub>: a pressão o aumenta. É positivo em uma célula túrgida, em que a parede empurra de volta o conteúdo; zero em uma célula flácida ou plasmolisada; negativo no xilema sob tensão.</p>
      <p>Na figura, o braço direito contém sacarose a ${M.OSM.C} M, com Ψ<sub>s</sub> = ${r0(M.OSM_PSIS)} kPa. Sem pressão sobre ele, seu Ψ fica abaixo do da água pura, e a água atravessa a membrana para dentro dele. Pressionar o êmbolo aumenta seu Ψ<sub>p</sub>; acima de ${r0(-M.OSM_PSIS)} kPa, seu Ψ fica acima de zero e a água é forçada a sair.</p>
      <p><b>Exemplo 1.</b> Uma célula vegetal tem Ψ<sub>s</sub> = ${M.EX1.psiS} kPa e Ψ<sub>p</sub> = +${M.EX1.psiP} kPa, então Ψ = ${M.EX1_PSI} kPa. Em uma solução com Ψ = ${M.EX1.bath} kPa, ela perde água, pois ${M.EX1_PSI} > ${M.EX1.bath}; perde turgor até seu Ψ cair e se igualar.</p>
      <p><b>Exemplo 2.</b> Célula A: Ψ<sub>s</sub> = ${M.EX2.A.psiS}, Ψ<sub>p</sub> = +${M.EX2.A.psiP}, então Ψ = ${M.EX2_A} kPa. Célula B: Ψ<sub>s</sub> = ${M.EX2.B.psiS}, Ψ<sub>p</sub> = +${M.EX2.B.psiP}, então Ψ = ${M.EX2_B} kPa. A água vai de A para B, embora A tenha mais soluto: seu potencial de pressão mais alto pesa mais que isso.</p>
      <p><b>A partir da concentração.</b> O Ψ<sub>s</sub> pode ser estimado como ${tex.inline(String.raw`\Psi_s = -iCRT`)} (<i>i</i> = 1 para a sacarose, <i>R</i> = ${R} L·kPa/(mol·K), <i>T</i> em kelvins). A ${TK - 273} °C, a sacarose isotônica da batata, a ${f(M.POT_X0)} M, dá</p>
      <div class="eq">${tex(String.raw`\Psi_s = -(1)(${t(M.POT_X0)})(${R})(${TK}) = ${t(M.POT_PSI, 0)}\ \text{kPa}`)}</div>
      <p>Nessa solução, as células estão exatamente no ponto de plasmólise, Ψ<sub>p</sub> = 0, então o potencial hídrico do tecido é de cerca de ${r0(M.POT_PSI)} kPa.</p>`,
    cam: { target: [ST.osm + 0.3, -0.8, 0], az: 4, el: 6, dist: 29 }, lit: 'piston', look: {}, scene: 'osm',
    fig: "Soluto contra pressão",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cellFacts = s => [['bath', `${f(M.bathC(s.c))} M`], ["contra o normal das células", M.tonicity(M.bathC(s.c))]];
export const PLATES = {
  stem: { text: "O caule leva xilema e floema lado a lado em feixes vasculares, entre as raízes e as folhas.", facts: () => [['xylem', "água, íons: para cima"], ['phloem', "sacarose: da fonte ao dreno"]] },
  leaves: { text: "As folhas são onde mais se perde água (transpiração) e onde se produz açúcar por fotossíntese: uma fonte.", facts: () => [['loses', "vapor de água"], ['exports', 'sucrose']] },
  bud: { text: "Uma gema em crescimento é um dreno: usa açúcar na respiração e no crescimento mais rápido do que consegue produzir.", facts: () => [["recebe açúcar de", "as folhas, pelo floema"]] },
  roots: { text: "As raízes absorvem água e íons minerais do solo e são um dreno de açúcar, que usam ou armazenam.", facts: () => [["absorve", "água, íons"], ['receives', 'sucrose']] },
  water: { text: "A água entra nas raízes, sobe pelo xilema e sai das folhas como vapor.", facts: () => [["uma volta", `${M.PLANT.run} s`]] },
  sugar: { text: "A sacarose produzida em uma folha viaja pelo floema até os drenos: aqui, para baixo até a raiz e para cima até a gema.", facts: () => [["movido por", "fluxo em massa sob pressão"]] },
  vessel: { text: "Um vaso do xilema: células que morreram e perderam o conteúdo e as paredes terminais, deixando um longo tubo de celulose e lignina.", facts: () => [['living?', 'no'], ['diameter', `${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm`]] },
  lignin: { text: "A lignina, depositada em anéis ou espirais, enrijece a parede para que ela não colapse para dentro sob tensão.", facts: () => [["anéis por elemento (figura)", `${M.XYL.rings - 1}`]] },
  endwall: { text: "Onde um elemento de vaso encontra o seguinte, a parede terminal se desfez, deixando apenas uma borda.", facts: () => [["elementos (figura)", `${M.XYL.elements}`]] },
  pits: { text: "Pontoações: regiões sem lignina, onde a água passa para o lado entre vasos e para fora, até outras células.", facts: () => [] },
  column: { text: "A coluna de água: contínua da raiz à folha, mantida unida pela coesão e puxada de cima.", facts: () => [["movido por", "tensão da transpiração"]] },
  flowup: { text: "O fluxo no xilema tem um só sentido: para cima.", facts: () => [] },
  epid: { text: "A epiderme e sua cutícula cerosa: quase impermeável, de modo que a água sai principalmente pelos estômatos.", facts: () => [] },
  palisade: { text: "Mesofilo paliçádico: células altas cheias de cloroplastos, o principal local da fotossíntese.", facts: () => [] },
  spongy: { text: "Mesofilo esponjoso: células soltas, com paredes úmidas em volta de grandes espaços de ar. A água evapora dessas paredes.", facts: () => [] },
  vein: { text: "Uma nervura: xilema e floema. O xilema traz água para repor o que evapora.", facts: () => [] },
  stoma: { text: "Um estômato: um poro entre duas células-guarda, que o abrem com luz (para o CO₂) e o fecham quando falta água.", facts: s => [['aperture', `${Math.round((0.75 + 0.25 * Math.cos(TAU * s.c / M.LEAF.run)) * 100)}% do mais largo`]] },
  vapor: { text: "O vapor de água se difunde dos espaços de ar saturados, pelo estômato, até o ar mais seco de fora.", facts: s => [["moléculas para fora (desde o início)", `${M.vaporOut(s.c)}`]] },
  ctube: { text: "O vaso: a lignina impede que ele seja achatado por sucção pela tensão interna.", facts: () => [] },
  chain: { text: "Coesão: cada molécula de água faz ligações de hidrogênio com as vizinhas, de modo que a coluna se mantém unida e transmite a tração.", facts: () => [['bond', "ligação de hidrogênio"]] },
  adhesion: { text: "Adesão: as moléculas de água também fazem ligações de hidrogênio com a celulose e a lignina hidrofílicas da parede.", facts: () => [] },
  pull: { text: "Tensão, uma pressão negativa, criada pela evaporação nas células da folha: a tração da transpiração.", facts: () => [["para sustentar 100 m", `${f(100 / M.MPA_HEIGHT, 2)} MPa`]] },
  gradient: { text: "O potencial hídrico cai do solo à folha (e muito mais bruscamente até o ar), então a água se move nesse sentido.", facts: () => M.PATH.map(([n, v]) => [n, `${f(v, 1)} MPa`]).concat([['air', `${f(M.PSI_AIR, 0)} MPa`]]) },
  cortex: { text: "Córtex fora dos feixes e medula dentro deles: células do parênquima para preenchimento e armazenamento.", facts: () => [] },
  sepid: { text: "A epiderme: uma única camada de células com uma cutícula cerosa.", facts: () => [] },
  sxylem: { text: "Xilema: o lado interno de cada feixe. Leva água para cima e, por ser lignificado, sustenta o caule.", facts: () => [["feixes (figura)", `${M.STEM.bundles}`]] },
  sphloem: { text: "Floema: o lado externo de cada feixe. Leva a seiva nos dois sentidos.", facts: () => [] },
  cambium: { text: "Câmbio: uma fina camada de células em divisão. Elas produzem novo xilema para dentro e novo floema para fora, de modo que o caule engrossa.", facts: () => [] },
  srise: { text: "A água sobe pelo xilema cortado; a sacarose se move nos dois sentidos no floema.", facts: () => [] },
  hair: { text: "A epiderme e seus pelos radiculares: extensões finas e longas que aumentam muito a área em contato com a água do solo.", facts: () => [] },
  rcortex: { text: "O córtex: a água e os íons o atravessam pelas paredes celulares e de célula em célula.", facts: () => [] },
  endo: { text: "A endoderme: sua estria de Caspary bloqueia as paredes celulares, então a água e os íons precisam passar pelas suas membranas.", facts: () => [] },
  stele: { text: "O cilindro central: xilema em uma estrela central, floema entre seus braços.", facts: () => [] },
  ions: { text: "Íons minerais: absorvidos por transporte ativo e bombeados para o xilema, reduzindo seu potencial hídrico.", facts: s => [['now', M.rootStep(s.c)]] },
  rwater: { text: "A água segue os íons até o xilema por osmose, do potencial hídrico maior para o menor.", facts: () => [] },
  rpress: { text: "Pressão radicular: a água que entra no xilema só tem um caminho, para cima, então uma pressão positiva se acumula.", facts: () => [['typical', `${M.ROOT.pressure} MPa`], ["poderia elevar", `${r0(M.ROOT_H)} m`]] },
  sieve: { text: "Elementos de tubo crivado: células vivas sem núcleo, unidas pelas pontas em um tubo com lúmens abertos.", facts: () => [['nucleus', "nenhum na maturidade"]] },
  plates: { text: "Placas crivadas: paredes terminais perfuradas. A seiva flui pelos poros; um dano os veda.", facts: () => [] },
  companion: { text: "Células companheiras: núcleo, ribossomos e muitas mitocôndrias. Mantêm o tubo crivado vivo e o carregam com sacarose.", facts: () => [['loading', "ativo: cotransporte H⁺–sacarose"]] },
  plasmo: { text: "Plasmodesmos: canais pelas paredes que ligam a célula companheira e o elemento de tubo crivado.", facts: () => [] },
  sap: { text: "Seiva do floema: sobretudo sacarose em água, com aminoácidos e hormônios, movendo-se sob pressão.", facts: () => [] },
  source: { text: "Uma fonte: aqui, uma célula de folha produzindo sacarose por fotossíntese e a carregando no floema.", facts: () => [["Ψp do floema", `${sg(M.SRC.psiP)} MPa`], ["Ψ do floema", `${f(M.SRC_PSI, 1)} MPa`]] },
  sink: { text: "Um dreno: aqui, uma célula de raiz, usando a sacarose na respiração ou armazenando-a como amido.", facts: () => [["Ψp do floema", `${sg(M.SNK.psiP)} MPa`], ["Ψ do floema", `${f(M.SNK_PSI, 1)} MPa`]] },
  phl: { text: "O tubo crivado entre eles: pressão alta na ponta da fonte, mais baixa na ponta do dreno.", facts: () => [["diferença de pressão", `${f(M.DRIVE, 1)} MPa`]] },
  xyl: { text: "O xilema ao lado: a água entra no floema vinda dele na fonte e volta a ele no dreno.", facts: () => [] },
  sucrose: { text: "Sacarose: carregada na fonte, levada por fluxo em massa, descarregada no dreno.", facts: s => [['now', M.flowStep(s.c)]] },
  fwater: { text: "Água: segue a sacarose para dentro do floema por osmose e sai dele de novo no dreno.", facts: () => [] },
  massflow: { text: "Fluxo em massa: toda a seiva se move junta, descendo o gradiente de pressão.", facts: () => [["taxa (traçador)", `${f(M.TRACER_RATE)} m/h`]] },
  tbath: { text: "O banho: quanto mais pontos de tinta, maior a concentração de soluto.", facts: cellFacts },
  twall: { text: "A parede celular: celulose, forte o bastante para resistir à pressão de um protoplasto inchado.", facts: s => [["pressão sobre ela", `${r0(M.plantPsiP(s.c))} kPa`]] },
  proto: { text: "O protoplasto: membrana, citoplasma e vacúolo (azul). Preenche a parede quando túrgido e se afasta dela quando plasmolisado.", facts: s => [['state', M.plantState(s.c)], ['volume', `${f(M.plantVol(s.c))} × cheia`], ["Ψp", `${r0(M.plantPsiP(s.c))} kPa`]] },
  rbc: { text: "Uma hemácia não tem parede: incha em um banho hipotônico e encolhe em um hipertônico.", facts: s => [['volume', `${f(M.rbcVol(s.c))} × o normal`], ...cellFacts(s)] },
  tflow: { text: "Movimento líquido de água: por osmose, em direção à maior concentração de soluto.", facts: s => [['now', M.cellC(s.c) > M.bathC(s.c) + 0.005 ? "para dentro das células" : M.cellC(s.c) < M.bathC(s.c) - 0.005 ? "para fora das células" : 'none']] },
  pdata: { text: "Cada ponto: a variação percentual média da massa dos cilindros em uma concentração (dados hipotéticos de uma turma).", facts: () => M.POT.C.map((c, i) => [`${c} M`, `${sg(M.POT.pct[i])}%`]) },
  pfit: { text: "A reta de mínimos quadrados pelas médias.", facts: () => [['intercept', `${sg(M.POT_INT)}%`], ['slope', `${f(M.POT_SLOPE, 1)}% por M`]] },
  pcross: { text: "Onde a reta cruza o zero: o tecido nem ganha nem perde água. Essa solução é isotônica em relação a ele.", facts: () => [['concentration', `${f(M.POT_X0)} M`], ["Ψ (HL)", `${r0(M.POT_PSI)} kPa`]] },
  cores: { text: "Os cilindros, antes e depois da imersão (variação de comprimento exagerada): mais longos em soluções diluídas, mais curtos em concentradas.", facts: () => [] },
  utube: { text: "Um osmômetro: água pura e uma solução de sacarose separadas por uma membrana.", facts: () => [] },
  membrane: { text: "Uma membrana parcialmente permeável: a água a atravessa; a sacarose não.", facts: () => [] },
  purewater: { text: "Água pura à pressão atmosférica: Ψ = 0 por definição.", facts: () => [['Ψ', "0 kPa"]] },
  solution: { text: "A solução de sacarose: seus solutos reduzem o Ψs; a pressão do êmbolo aumenta o Ψp.", facts: s => [["Ψs", `${r0(M.OSM_PSIS)} kPa`], ["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`], ['Ψ', `${r0(M.osmPsi(s.c))} kPa`]] },
  piston: { text: "O êmbolo: pressão aplicada à solução, um potencial de pressão positivo, como a parede celular aplica a uma célula túrgida.", facts: s => [["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`]] },
  omove: { text: "A água se move do Ψ maior para o menor: para dentro da solução enquanto o Ψ dela está abaixo de zero, para fora quando o êmbolo o leva acima.", facts: s => [['now', M.osmPsi(s.c) < -5 ? "para dentro da solução" : M.osmPsi(s.c) > 5 ? "para fora da solução" : "sem movimento líquido"]] },
};
