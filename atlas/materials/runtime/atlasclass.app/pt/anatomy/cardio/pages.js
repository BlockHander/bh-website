// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const pathNow = s => M.PATH[M.cycle(s, 'flow', M.PATH.length).k];
const aboNow = s => M.ABO[M.cycle(s, 'abo', M.ABO.length).k];
const condNow = s => { const k = M.condAt(M.clk(s, 'ecg') % (2 * M.BEAT)); return k < 0 ? "nenhum: entre os batimentos" : M.COND[k].name; };
const receives = r => M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Sangue, coração e vasos", sub: "o sangue, o coração como bomba, os vasos e a pressão arterial, a linfa e a imunidade",
    body: `
      <p class="lede">O sangue é um tecido conjuntivo com matriz líquida. Ele transporta oxigênio, nutrientes, hormônios, excretas e calor, defende o corpo e fecha os próprios vazamentos por coagulação.</p>
      <p>Centrifugue um tubo de sangue e ele se separa. A figura mostra o resultado:</p>
      <ul>
        <li>O <b>plasma</b> em cima, cerca de ${M.SPUN.plasma}% do volume.</li>
        <li>Uma fina <b>camada leucoplaquetária</b> de leucócitos e plaquetas, menos de ${M.SPUN.buffy}%.</li>
        <li>As <b>hemácias</b> embaixo, cerca de ${M.SPUN.rbc}%. Essa proporção é o <b>hematócrito</b>.</li>
      </ul>
      ${tbl(["parte do plasma", 'what', 'role'], M.PLASMA)}
      ${tbl(["elemento figurado", "quantos", 'role'], M.CELLS)}
      <p>Todos os elementos figurados vêm de células-tronco da medula óssea vermelha (<b>hematopoese</b>). Este capítulo acompanha o sangue: suas células, seus grupos, o coração que o bombeia, os vasos que o transportam e o sistema linfático que devolve o que vaza.</p>`,
    cam: { target: [ST.blood, 4.6, 0], az: -10, el: 6, dist: 34 }, lit: 'rbcLayer', look: {}, scene: 'blood',
    fig: "Sangue centrifugado",
  },
  {
    kicker: '6.1', title: "Hemácias e hemoglobina", sub: "como o sangue transporta oxigênio",
    body: `
      <p class="lede">Uma hemácia (eritrócito) é um saco de hemoglobina. As maduras não têm núcleo nem mitocôndrias, o que deixa espaço para mais hemoglobina e faz com que não consumam nada do O₂ que carregam.</p>
      <p>Cada molécula de <b>hemoglobina</b> tem ${M.RBC.hemes} cadeias proteicas, cada uma com um grupo <b>heme</b> que contém um átomo de ferro capaz de ligar um O₂, de modo que uma hemoglobina carrega até ${M.RBC.hemes} O₂. Nos pulmões, onde o O₂ é alto, a hemoglobina se carrega; nos tecidos, onde ele é baixo, ela o solta. A figura faz uma célula ir e voltar.</p>
      <p>O formato de <b>disco bicôncavo</b> da célula dá uma grande superfície para as trocas gasosas e permite que ela se dobre para passar por capilares mais estreitos que ela. As hemácias vivem até ${M.RBC.life} dias; depois, macrófagos do baço e do fígado as destroem, reciclam o ferro e transformam o heme em <b>bilirrubina</b>, que o fígado excreta na bile.</p>
      <p>A produção de hemácias é controlada pela <b>eritropoetina (EPO)</b>, um hormônio dos rins liberado quando o O₂ do sangue está baixo, como em grandes altitudes. Poucas hemácias ou pouca hemoglobina é <b>anemia</b>.</p>`,
    cam: { target: [ST.rbc, 4.8, 0], az: -6, el: 8, dist: 36 }, lit: 'rbcCell', look: {}, scene: 'rbc',
    fig: "Carregando e descarregando",
  },
  {
    kicker: '6.2', title: "Tipos sanguíneos", sub: "os grupos ABO e Rh",
    body: `
      <p class="lede">As hemácias têm moléculas na superfície, os <b>antígenos</b>, que variam de pessoa para pessoa. Se uma transfusão traz células com um antígeno que o receptor não tem, os anticorpos do receptor se ligam a elas e as fazem se agrupar (aglutinar) e estourar.</p>
      ${tbl(['type', "antígenos nas hemácias", "anticorpos no plasma", "pode receber hemácias de"], M.ABO.map(t => [t.type, t.antigens.join(' and ') || 'none', t.antibodies, receives(t)]))}
      <p>A regra: as hemácias do doador não podem ter nenhum antígeno que o receptor não tenha. Assim, o tipo O (sem antígenos A nem B) pode dar hemácias a qualquer pessoa, o <b>doador universal</b>, e o tipo AB (sem anti-A nem anti-B) pode receber de qualquer pessoa, o <b>receptor universal</b>. A figura destaca cada tipo, um de cada vez.</p>
      <p>O grupo <b>Rh</b> acrescenta mais um antígeno (D): as pessoas Rh positivo o têm, as Rh negativo não. Ao contrário dos anticorpos anti-A e anti-B, os anticorpos anti-Rh só se formam após a exposição, como quando uma mãe Rh negativo gera um bebê Rh positivo; uma gravidez Rh positivo posterior pode então ser atacada (doença hemolítica do recém-nascido), o que uma injeção dada à mãe previne.</p>`,
    cam: { target: [ST.abo, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'typeA', look: {}, scene: 'abo',
    fig: "A, B, AB e O",
  },
  {
    kicker: '6.3', title: "O coração e o caminho do sangue", sub: "quatro câmaras, quatro valvas, duas circulações",
    body: `
      <p class="lede">O coração são duas bombas lado a lado. O lado direito bombeia o sangue para os pulmões; o lado esquerdo o bombeia para o resto do corpo.</p>
      <ol>${M.PATH.map(p => `<li><b>${p.name}:</b> ${p.say}.</li>`).join('')}</ol>
      <p>As valvas mantêm o fluxo em um só sentido: as valvas <b>tricúspide</b> e <b>mitral</b> (bicúspide) entre os átrios e os ventrículos, e as valvas semilunares <b>pulmonar</b> e <b>aórtica</b>, onde o sangue sai dos ventrículos. O fechamento delas produz as bulhas cardíacas, “tum” (valvas atrioventriculares) e “tá” (valvas semilunares).</p>
      <p>A <b>circulação pulmonar</b> é curta e de baixa pressão; a <b>circulação sistêmica</b> chega a todos os órgãos, por isso a parede do ventrículo esquerdo é muito mais grossa. Os dois lados bombeiam o mesmo volume a cada batimento. O próprio músculo do coração é nutrido pelas <b>artérias coronárias</b>; quando uma é bloqueada, parte da parede fica sem suprimento: é o infarto (infarto agudo do miocárdio).</p>
      <p>A figura acompanha o sangue pelas duas circulações, em azul onde é pobre em O₂ e em vermelho onde é rico, destacando cada parada, uma de cada vez. Ela é desenhada de frente, então o lado direito do coração fica à sua esquerda.</p>`,
    cam: { target: [ST.flow, 4.6, 0], az: -8, el: 6, dist: 46 }, lit: 'lv', look: {}, scene: 'flow',
    fig: "Duas circulações",
  },
  {
    kicker: '6.4', title: "O batimento cardíaco e o ECG", sub: "o sistema de condução",
    body: `
      <p class="lede">O músculo cardíaco bate por conta própria. Células especiais definem o ritmo e espalham cada sinal em ordem, de modo que os átrios se contraem antes dos ventrículos.</p>
      ${tbl(['part', 'does'], M.COND.map(c => [c.name, c.say]))}
      <p>Sozinho, o nó SA dispararia ${M.SA[0]}–${M.SA[1]} vezes por minuto; em repouso, o nervo vago parassimpático o desacelera para cerca de ${M.HR}. O atraso do nó AV, de cerca de ${M.AV_MS} ms, dá tempo para os átrios terminarem de se esvaziar.</p>
      <p>Um <b>eletrocardiograma (ECG)</b> registra esses sinais a partir da pele:</p>
      <ul>
        <li><b>Onda P:</b> os átrios se despolarizam (e depois se contraem).</li>
        <li><b>Complexo QRS:</b> os ventrículos se despolarizam (e depois se contraem). Os átrios se repolarizam ao mesmo tempo, escondidos nele.</li>
        <li><b>Onda T:</b> os ventrículos se repolarizam.</li>
      </ul>
      <p>A figura destaca cada parte do sistema de condução enquanto o traçado (formato ilustrativo, ${M.HR} batimentos por minuto) desenha a onda correspondente.</p>`,
    cam: { target: [ST.ecg, 6.2, 0], az: -6, el: 4, dist: 38 }, lit: 'sa', look: {}, scene: 'ecg',
    fig: "Sinal e traçado",
  },
  {
    kicker: '6.5', title: "O ciclo cardíaco e o débito cardíaco", sub: "sístole, diástole e quanto o coração bombeia",
    body: `
      <p class="lede">Um batimento do coração, contração (<b>sístole</b>) e relaxamento (<b>diástole</b>), é um ciclo cardíaco. A ${M.HR} batimentos por minuto, ele dura 60/${M.HR} s = ${M.CC_MS} ms.</p>
      <ul>
        <li><b>Sístole atrial,</b> cerca de ${M.CC.atrial} ms: os átrios completam o enchimento dos ventrículos.</li>
        <li><b>Sístole ventricular,</b> cerca de ${M.CC.vsys} ms: os ventrículos se contraem, as valvas AV se fecham, as valvas semilunares se abrem e o sangue é ejetado.</li>
        <li><b>Diástole,</b> cerca de ${M.CC.diast} ms: as câmaras relaxam e se enchem. A maior parte do enchimento acontece aqui, de forma passiva.</li>
      </ul>
      <p>O ventrículo esquerdo se enche até cerca de ${M.EDV} mL (<b>volume diastólico final</b>) e bombeia cerca de ${M.SV} mL, o <b>volume sistólico</b>, restando cerca de ${M.ESV} mL. A figura desenha o volume ao longo de um ciclo (tempo ilustrativo).</p>
      <p>O <b>débito cardíaco</b> é o volume bombeado por minuto:</p>
      <p class="eq">DC = FC × VS = ${M.HR} batimentos/min × ${M.SV} mL = ${M.HR * M.SV} mL/min ≈ ${M.CO} L/min</p>
      <p>cerca de todo o volume de sangue a cada minuto. O exercício pode multiplicá-lo várias vezes, aumentando tanto a frequência cardíaca (nervos simpáticos, adrenalina) quanto o volume sistólico (contração mais forte; mais enchimento, o mecanismo de <b>Frank–Starling</b>).</p>`,
    cam: { target: [ST.cycle, 5.8, 0], az: -6, el: 4, dist: 38 }, lit: 'lvVol', look: {}, scene: 'cycle',
    fig: "Enchendo e esvaziando",
  },
  {
    kicker: '6.6', title: "Vasos e pressão arterial", sub: "artérias, capilares, veias; pressão sistólica, diastólica e média",
    body: `
      <p class="lede">As artérias levam o sangue para longe do coração, as veias o trazem de volta, e os capilares, entre elas, são onde acontecem as trocas com os tecidos.</p>
      ${tbl(['vessel', 'wall', 'job'], M.VESSELS)}
      <p>A <b>pressão arterial</b> é a força do sangue sobre as paredes dos vasos. Nas grandes artérias, ela oscila a cada batimento: um valor normal em adultos é <b>${M.BP.sys}/${M.BP.dia} mm Hg</b>, sistólica sobre diastólica. A média que impulsiona o fluxo é a <b>pressão arterial média</b>:</p>
      <p class="eq">PAM = diastólica + (sistólica − diastólica)/3 = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg</p>
      <p>(O valor diastólico pesa mais porque o coração passa mais tempo em diástole.) A pressão cai de forma contínua ao longo da circulação, e mais bruscamente nas <b>arteríolas</b>, cujas paredes musculares definem quanto sangue cada órgão recebe. Nas veias ela é baixa, por isso elas dependem das valvas e da compressão pelos músculos esqueléticos ao redor para devolver o sangue. A figura desenha a pressão ao longo da circulação sistêmica (formato ilustrativo), pulsando a cada batimento.</p>
      <p>A pressão arterial alta por muito tempo (<b>hipertensão</b>) sobrecarrega o coração e danifica os vasos; muitas vezes não dá sintomas.</p>`,
    cam: { target: [ST.bp, 5.6, 0], az: -6, el: 4, dist: 40 }, lit: 'pressure', look: {}, scene: 'bp',
    fig: "A pressão ao longo do caminho",
  },
  {
    kicker: '6.7', title: "Linfa e imunidade", sub: "o sistema linfático; defesas inata e adaptativa",
    body: `
      <p class="lede">Nos capilares, um pouco mais de líquido sai do que é reabsorvido. O <b>sistema linfático</b> recolhe esse líquido, agora chamado <b>linfa</b>, e o devolve ao sangue por veias perto do coração.</p>
      <p>No caminho, a linfa passa pelos <b>linfonodos</b>, que a filtram. Seus linfócitos encontram os patógenos que ela carrega, e por isso os linfonodos ficam inchados durante uma infecção. Outros órgãos linfáticos são o <b>baço</b> (filtra o sangue, remove hemácias velhas), o <b>timo</b> (onde os linfócitos T amadurecem) e a medula óssea vermelha (onde todas as células do sangue são produzidas).</p>
      ${tbl(['defense', 'what', 'how'], M.DEFENSE)}
      <p>As defesas inatas respondem em minutos a horas, sempre do mesmo jeito. A resposta adaptativa leva dias na primeira vez, mas é específica e deixa <b>células de memória</b>, de modo que uma segunda exposição é enfrentada rápido e com força. As <b>vacinas</b> usam isso: uma forma inofensiva do antígeno treina o sistema adaptativo com antecedência.</p>`,
    cam: { target: [ST.lymph - 0.6, 4.6, 0], az: -6, el: 8, dist: 46 }, lit: 'node', look: {}, scene: 'lymph',
    fig: "O líquido volta ao sangue",
  },
];

const step = k => ({ text: `${M.PATH.find(p => p.key === k).name}: ${M.PATH.find(p => p.key === k).say}.`, facts: s => [["em destaque agora", pathNow(s).name]] });
const cond = k => ({ text: `${M.COND.find(c => c.key === k).name}: ${M.COND.find(c => c.key === k).say}.`, facts: s => [["disparando agora", condNow(s)]] });
const typ = t => ({ text: `Tipo ${t.type}: antígenos ${t.antigens.join(' and ') || 'none'}; anticorpos no plasma ${t.antibodies}.`, facts: () => [["pode receber de", receives(t)]] });
export const PLATES = {
  tube: { text: "Um tubo de sangue depois de centrifugado.", facts: () => [['plasma', `${M.SPUN.plasma}%`], ["camada leucoplaquetária", `menos de ${M.SPUN.buffy}%`], ["hemácias", `${M.SPUN.rbc}%`]] },
  rbcLayer: { text: "As hemácias sedimentadas: o hematócrito.", facts: () => [['hematocrit', `cerca de ${M.SPUN.rbc}%`]] },
  buffy: { text: "A camada leucoplaquetária: leucócitos e plaquetas.", facts: () => [["leucócitos", "5000–10,000 por µL"]] },
  plasma: { text: "Plasma: principalmente água, com proteínas e solutos dissolvidos.", facts: () => M.PLASMA.map(p => [p[0], p[1]]) },
  lungSide: { text: "Um alvéolo nos pulmões, onde o O₂ é alto.", facts: () => [['hemoglobin', "carrega O₂"]] },
  tissueSide: { text: "Tecido do corpo, onde o O₂ é baixo.", facts: () => [['hemoglobin', "libera O₂"]] },
  rbcCell: { text: "Uma hemácia: um disco bicôncavo sem núcleo.", facts: () => [['lives', `até ${M.RBC.life} dias`], ["produzida sob ação da", "eritropoetina (EPO)"]] },
  hb: { text: "Os grupos heme da hemoglobina, cada um com um átomo de ferro.", facts: () => [["O₂ por hemoglobina", `até ${M.RBC.hemes}`]] },
  o2: { text: "Oxigênio ligado à hemoglobina.", facts: s => [["sítios ocupados agora", `${Math.round(M.loadAt(M.U(s, 'rbc')) * M.RBC.hemes)} of ${M.RBC.hemes}`]] },
  typeA: typ(M.ABO[0]), typeB: typ(M.ABO[1]), typeAB: typ(M.ABO[2]), typeO: typ(M.ABO[3]),
  antibodies: { text: "Os anticorpos que cada tipo tem no plasma: contra os antígenos que ele não tem.", facts: s => [["tipo destacado", aboNow(s).type]] },
  ra: step('ra'), rv: step('rv'), lungs: step('lungs'), la: step('la'), lv: step('lv'), bodyH: step('bodyH'),
  bloodFlow: { text: "Sangue pelas duas circulações: azul onde é pobre em O₂, vermelho onde é rico.", facts: s => [["em destaque agora", pathNow(s).name]] },
  heartC: { text: "O coração, transparente.", facts: () => [["frequência em repouso", `cerca de ${M.HR} batimentos por minuto`]] },
  sa: cond('sa'), av: cond('av'), his: cond('his'), purk: cond('purk'),
  ecgTrace: { text: "O ECG: onda P, complexo QRS, onda T (formato ilustrativo).", facts: s => [['now', M.ecgSay(M.clk(s, 'ecg') % (2 * M.BEAT))]] },
  lvVol: { text: "O volume do ventrículo esquerdo ao longo de um ciclo (tempo ilustrativo).", facts: () => [['end-diastolic', `cerca de ${M.EDV} mL`], ["volume sistólico", `cerca de ${M.SV} mL`], ['end-systolic', `cerca de ${M.ESV} mL`]] },
  phases: { text: "As três fases de um ciclo de 800 ms.", facts: () => [["sístole atrial", `${M.CC.atrial} ms`], ["sístole ventricular", `${M.CC.vsys} ms`], ['diastole', `${M.CC.diast} ms`]] },
  heartV: { text: "Os ventrículos, inchando e encolhendo com o volume.", facts: () => [["débito cardíaco", `${M.HR} × ${M.SV} mL ≈ ${M.CO} L/min`]] },
  artery: { text: `Artéria: ${M.VESSELS[0][1]}.`, facts: () => [['job', M.VESSELS[0][2]]] },
  capillary: { text: `Capilar: ${M.VESSELS[1][1]}.`, facts: () => [['job', M.VESSELS[1][2]]] },
  vein: { text: `Veia: ${M.VESSELS[2][1]}.`, facts: () => [['job', M.VESSELS[2][2]]] },
  pressure: { text: "Pressão ao longo da circulação sistêmica (formato ilustrativo): ela pulsa nas artérias e cai mais nas arteríolas.", facts: () => [['normal', `${M.BP.sys}/${M.BP.dia} mm Hg`]] },
  mapLine: { text: "Pressão arterial média.", facts: () => [['MAP', `${Math.round(M.MAP)} mm Hg`]] },
  capBed: { text: "Um capilar sanguíneo: sai mais líquido do que volta.", facts: () => [["líquido extravasado", "recolhido como linfa"]] },
  lymphVessel: { text: "Vasos linfáticos, com valvas, levando a linfa em direção ao coração.", facts: () => [["desembocam em", "veias perto do coração"]] },
  node: { text: "Um linfonodo, filtrando a linfa.", facts: () => [['swells', "durante uma infecção"]] },
  lymphocytes: { text: "Linfócitos no linfonodo: linfócitos B e linfócitos T.", facts: () => [["linfócitos B", 'antibodies'], ["linfócitos T", "coordenam; matam células infectadas"]] },
  veinL: { text: "Uma veia perto do coração, onde a linfa volta ao sangue.", facts: () => [['vein', 'subclavian']] },
};
