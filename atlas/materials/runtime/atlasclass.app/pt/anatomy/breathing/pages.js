// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const aw = k => M.AIRWAY.find(a => a.key === k);
const awNow = s => M.AIRWAY[M.cycle(s, 'airway', M.AIRWAY.length).k];
const sat = p => Math.round(M.satAt(p));
const ex = { p1: M.ATM, v1: M.BOY.v0, v2: M.BOY.v0 + M.BOY.dv };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Respiração e trocas gasosas", sub: "as vias aéreas, a mecânica da respiração, os volumes pulmonares, as trocas gasosas e o transporte, o controle",
    body: `
      <p class="lede">Toda célula precisa de um fornecimento constante de O₂ e precisa eliminar o CO₂. O sistema respiratório leva o ar para perto do sangue; o sistema cardiovascular transporta os gases até as células e delas de volta.</p>
      <p>O ar segue um só caminho, que a figura ilumina a partir do topo:</p>
      ${tbl(['part', 'does', 'zone'], M.AIRWAY.map(a => [a.name, a.does, a.zone]))}
      <p>A <b>zona de condução</b>, do nariz até os menores bronquíolos, apenas conduz, limpa, aquece e umedece o ar. Seu revestimento prende a poeira no muco, e os cílios varrem o muco até a garganta para ser engolido (o <b>escada rolante mucociliar</b>), que o cigarro paralisa. As trocas gasosas acontecem só na <b>zona respiratória</b>: os menores bronquíolos, os ductos alveolares e os alvéolos.</p>`,
    cam: { target: [ST.airway, 6.4, 0], az: -10, el: 6, dist: 30 }, lit: 'trachea', look: {}, scene: 'airway',
    fig: "Do nariz aos alvéolos",
  },
  {
    kicker: '7.1', title: "Os alvéolos", sub: "onde o ar encontra o sangue",
    body: `
      <p class="lede">Os pulmões têm centenas de milhões de alvéolos, cada um envolto por capilares. Juntos, formam uma enorme superfície fina para as trocas gasosas.</p>
      ${tbl(['cell', 'where', 'does'], M.ALV_CELLS)}
      <p>A <b>membrana respiratória</b>, a parede do alvéolo mais a parede do capilar, é extremamente fina, por isso os gases a atravessam por simples <b>difusão</b> numa fração de segundo. Na figura, o O₂ passa para o sangue e o CO₂ sai.</p>
      <p>A água que reveste os alvéolos tem uma tensão superficial que tende a fazê-los colapsar. O <b>surfactante</b> a reduz. Bebês que nascem muito cedo podem ainda não produzir o bastante, e seus alvéolos colapsam a cada respiração (síndrome do desconforto respiratório). Tudo o que engrossa a membrana (o líquido na pneumonia) ou destrói alvéolos (o enfisema) retarda as trocas gasosas.</p>`,
    cam: { target: [ST.alveolus, 5.6, 0], az: -8, el: 8, dist: 30 }, lit: 'capA', look: {}, scene: 'alveolus',
    fig: "O ar encontra o sangue",
  },
  {
    kicker: '7.2', title: "Como respiramos", sub: "a lei de Boyle, o diafragma e as diferenças de pressão",
    body: `
      <p class="lede">O ar flui da pressão alta para a baixa. A respiração funciona mudando o volume do tórax, o que muda a pressão dentro dos pulmões.</p>
      <p><b>Lei de Boyle:</b> para uma quantidade fixa de gás em temperatura constante, pressão e volume são inversamente proporcionais:</p>
      <p class="eq">P₁V₁ = P₂V₂</p>
      <p>Se ${ex.v1} L de ar a ${ex.p1} mm Hg fossem esticados até ${ex.v2} L, sua pressão cairia para ${ex.p1} × ${ex.v1}/${ex.v2} ≈ ${Math.round(M.BOYLE(ex.p1, ex.v1, ex.v2))} mm Hg. Os pulmões nunca chegam a tanto, porque o ar entra assim que a pressão cai um pouco abaixo da do ar de fora; a figura mostra uma pressão poucos milímetros abaixo de ${M.ATM} enquanto o ar entra.</p>
      <ul>
        <li><b>Inspiração</b> (ativa): o <b>diafragma</b> se contrai e se achata, e os músculos intercostais externos elevam as costelas. O tórax aumenta; os pulmões, presos à parede torácica pelo líquido entre as pleuras, se expandem junto. A pressão interna cai abaixo da atmosférica, e o ar entra.</li>
        <li><b>Expiração</b> (em repouso, passiva): os músculos relaxam; os pulmões elásticos retornam ao tamanho original, o volume diminui, a pressão sobe acima da atmosférica e o ar sai. A expiração forçada usa os músculos abdominais e os intercostais internos.</li>
      </ul>`,
    cam: { target: [ST.boyle, 5.2, 0], az: -10, el: 6, dist: 40 }, lit: 'diaphragm', look: {}, scene: 'boyle',
    fig: "Volume aumenta, pressão diminui",
  },
  {
    kicker: '7.3', title: "Volumes pulmonares", sub: "volume corrente, reservas, capacidade vital",
    body: `
      <p class="lede">Um <b>espirômetro</b> mede o ar que entra e sai. A figura desenha o espirograma de um homem adulto típico: respirações tranquilas, a inspiração mais profunda possível, a expiração mais profunda possível.</p>
      ${tbl(['volume', 'what', 'about'], [["Volume corrente (VC)", "uma respiração tranquila", `${M.VOL.tv} mL`], ["Volume de reserva inspiratório (VRI)", "ar extra que você consegue inspirar", `${M.VOL.irv} mL`], ["Volume de reserva expiratório (VRE)", "ar extra que você consegue forçar para fora", `${M.VOL.erv} mL`], ["Volume residual (VR)", "ar que sempre permanece", `${M.VOL.rv} mL`]])}
      <p>As capacidades são somas de volumes:</p>
      <p class="eq">capacidade vital = VC + VRI + VRE = ${M.VOL.tv} + ${M.VOL.irv} + ${M.VOL.erv} = ${M.VC} mL</p>
      <p class="eq">capacidade pulmonar total = capacidade vital + VR = ${M.VC} + ${M.VOL.rv} = ${M.TLC} mL</p>
      <p>A capacidade vital costuma ser de 4000–5000 mL; os volumes das mulheres são menores (capacidade pulmonar total de cerca de 4200 mL). O volume residual não pode ser expirado porque o tórax não consegue espremer os pulmões até esvaziá-los; ele mantém os alvéolos abertos e as trocas gasosas acontecendo entre uma respiração e outra.</p>`,
    cam: { target: [ST.spiro + 0.6, 4.4, 0], az: -6, el: 4, dist: 52 }, lit: 'spiro', look: {}, scene: 'spiro',
    fig: "Um espirograma",
  },
  {
    kicker: '7.4', title: "Trocas gasosas", sub: "pressões parciais e difusão",
    body: `
      <p class="lede">Cada gás de uma mistura exerce sua própria parte da pressão total, a sua <b>pressão parcial</b> (lei de Dalton). Um gás se difunde de onde sua pressão parcial é maior para onde é menor.</p>
      <p>O ar tem cerca de ${M.O2_FRAC * 100}% de O₂, então ao nível do mar PO₂ = ${M.O2_FRAC} × ${M.ATM} ≈ ${M.PP.air.o2} mm Hg. Nos alvéolos ela é menor, cerca de ${M.PP.alv.o2}, porque o ar fresco se mistura com o ar que já estava lá.</p>
      ${tbl(['', "PO₂ (mm Hg)", "PCO₂ (mm Hg)"], [["Sangue chegando aos pulmões", M.PP.venous.o2, M.PP.venous.co2], ["Ar alveolar", M.PP.alv.o2, M.PP.alv.co2], ["Sangue saindo dos pulmões", `about ${M.PP.arterial.o2}`, M.PP.arterial.co2]])}
      <p>Nos pulmões (<b>respiração externa</b>), o O₂ passa para o sangue a favor de um gradiente de ${M.PP.alv.o2} − ${M.PP.venous.o2} = ${M.PP.alv.o2 - M.PP.venous.o2} mm Hg; o CO₂ sai a favor de um gradiente de apenas ${M.PP.venous.co2 - M.PP.alv.co2} mm Hg, mas o CO₂ se dissolve e se difunde com tanta facilidade que a troca acompanha o ritmo. Nos tecidos (<b>respiração interna</b>), os gradientes se invertem: o O₂ sai do sangue e o CO₂ entra nele.</p>`,
    cam: { target: [ST.gas, 2.8, 0], az: -6, el: 6, dist: 40 }, lit: 'ppBars', look: {}, scene: 'gas',
    fig: "A favor dos gradientes",
  },
  {
    kicker: '7.5', title: "Transporte de O₂ e CO₂", sub: "saturação da hemoglobina; bicarbonato",
    body: `
      <p class="lede">Muito pouco O₂ se dissolve no plasma. Quase todo ele viaja na hemoglobina, e a quantidade que a hemoglobina carrega depende da PO₂ ao redor dela.</p>
      <p>A figura desenha a <b>curva de dissociação da oxiemoglobina</b>. O formato em S é importante:</p>
      <ul>
        <li>Na PO₂ dos pulmões, de cerca de ${M.PP.arterial.o2} mm Hg, a hemoglobina está cerca de ${sat(M.PP.arterial.o2)}% saturada e a curva é plana, de modo que mesmo uma queda razoável na PO₂ alveolar quase não reduz a carga.</li>
        <li>Em um tecido em repouso, a ${M.PP.venous.o2} mm Hg, ela ainda está cerca de ${sat(M.PP.venous.o2)}% saturada: o sangue volta com uma reserva. Onde a curva é inclinada, uma pequena queda adicional na PO₂, como num músculo em atividade, libera muito O₂.</li>
      </ul>
      <p>Mais CO₂, mais ácido (pH mais baixo) e temperatura mais alta, todos sinais de um tecido que trabalha muito, deslocam a curva para a direita (o <b>efeito Bohr</b>): a hemoglobina solta mais O₂ justamente onde ele é necessário. A curva azul é um deslocamento para a direita ilustrativo.</p>
      ${tbl(["O CO₂ é transportado como", 'share'], M.CO2T)}
      <p>A maior parte do CO₂ vira bicarbonato dentro das hemácias, acelerado pela enzima <b>anidrase carbônica</b>: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Nos pulmões, a reação corre no sentido inverso e o CO₂ é expirado.</p>`,
    cam: { target: [ST.curve, 4.6, 0], az: -6, el: 4, dist: 34 }, lit: 'ohCurve', look: {}, scene: 'curve',
    fig: "A curva em forma de S",
  },
  {
    kicker: '7.6', title: "Controle da respiração", sub: "o tronco encefálico e os quimiorreceptores",
    body: `
      <p class="lede">A respiração acontece sem que você pense nela, comandada pelos <b>centros respiratórios</b> do bulbo e da ponte, que enviam sinais rítmicos ao diafragma (pelos nervos frênicos) e aos músculos intercostais. Um adulto em repouso respira cerca de ${M.RATE[0]} a ${M.RATE[1]} vezes por minuto.</p>
      <p>O sinal mais forte para ajustar a respiração é o <b>CO₂</b>, não o O₂. O CO₂ forma ácido (H⁺) no sangue e no líquido cerebrospinal; os <b>quimiorreceptores centrais</b> do bulbo e os <b>quimiorreceptores periféricos</b> da aorta e das artérias carótidas o detectam, e o bulbo acelera e aprofunda a respiração até o excesso de CO₂ ser eliminado. Os quimiorreceptores periféricos também respondem a uma grande queda de O₂.</p>
      <p>A figura mostra uma apneia voluntária: o CO₂ sobe, a vontade de respirar cresce e, quando a respiração volta, ela é rápida e profunda até o CO₂ voltar a cerca de 40 mm Hg. Isso é retroalimentação negativa, e é por isso que você não consegue prender a respiração até desmaiar de propósito; o impulso de respirar vence antes.</p>
      <p><b>Hiperventilar</b> (respirar mais rápido do que o necessário) elimina CO₂ demais, o que eleva o pH do sangue e pode causar tontura e formigamento.</p>`,
    cam: { target: [ST.control + 0.4, 5.4, 0], az: -6, el: 6, dist: 46 }, lit: 'chemo', look: {}, scene: 'control',
    fig: "Comandada pelo CO₂",
  },
];

const way = k => ({ text: `${aw(k).name}: ${aw(k).does}.`, facts: s => [['zone', aw(k).zone], ["em destaque agora", awNow(s).name]] });
export const PLATES = {
  headB: { text: "A cabeça e o tórax, transparentes.", facts: () => [['lungs', "direito (3 lobos) e esquerdo (2 lobos)"]] },
  nose: way('nose'), pharynx: way('pharynx'), larynx: way('larynx'), trachea: way('trachea'), bronchi: way('bronchi'), bronchioles: way('bronchioles'), alveoli: way('alveoli'),
  alveolusA: { text: "Um alvéolo.", facts: () => [["troca por", 'diffusion']] },
  alvCells: { text: "Células da parede do alvéolo.", facts: () => M.ALV_CELLS.map(c => [c[0], c[2]]) },
  capA: { text: "Um capilar pulmonar envolvendo o alvéolo.", facts: () => [["PO₂ na chegada", `${M.PP.venous.o2} mm Hg`], ["PO₂ na saída", `cerca de ${M.PP.arterial.o2} mm Hg`]] },
  gasesA: { text: "O₂ se difundindo para o sangue, CO₂ para fora.", facts: () => [['membrane', "parede do alvéolo + parede do capilar"]] },
  chest: { text: "A cavidade torácica.", facts: () => [['law', "P₁V₁ = P₂V₂"]] },
  lungsB: { text: "Os pulmões, expandindo e retornando com o tórax.", facts: s => [["volume agora", `${(M.BOY.v0 + M.BOY.dv * M.breathAt(M.U(s, 'boyle'))).toFixed(2)} L (ilustrativo)`]] },
  diaphragm: { text: "O diafragma: o principal músculo da respiração.", facts: s => [['now', Math.sin(2 * Math.PI * M.U(s, 'boyle')) > 0 ? "contraindo: inspirando" : "relaxando: expirando"]] },
  airB: { text: "O ar se movendo a favor do seu gradiente de pressão.", facts: s => [["pressão interna agora", `${M.pressNow(M.U(s, 'boyle')).toFixed(1)} mm Hg`], ['outside', `${M.ATM} mm Hg`]] },
  spiro: { text: "Um espirograma (tempo ilustrativo).", facts: s => { const t = M.U(s, 'spiro') * M.SP.span; return [["volume nos pulmões agora", `${Math.round(M.spAt(t))} mL`]]; } },
  volBars: { text: "Os quatro volumes pulmonares, empilhados.", facts: () => [["capacidade vital", `${M.VC} mL`], ["capacidade pulmonar total", `${M.TLC} mL`]] },
  alvAir: { text: "Ar alveolar.", facts: () => [['PO₂', `${M.PP.alv.o2} mm Hg`], ['PCO₂', `${M.PP.alv.co2} mm Hg`]] },
  capG: { text: "Sangue num capilar pulmonar, fluindo das veias do corpo em direção ao lado esquerdo do coração.", facts: () => [['arriving', `PO₂ ${M.PP.venous.o2}, PCO₂ ${M.PP.venous.co2}`], ['leaving', `PO₂ cerca de ${M.PP.arterial.o2}, PCO₂ ${M.PP.arterial.co2}`]] },
  gasesG: { text: "O₂ e CO₂ se difundindo, cada um a favor do seu próprio gradiente.", facts: () => [["gradiente de O₂", `${M.PP.alv.o2 - M.PP.venous.o2} mm Hg`], ["gradiente de CO₂", `${M.PP.venous.co2 - M.PP.alv.co2} mm Hg`]] },
  ppBars: { text: "Pressões parciais de O₂ (vermelho) e CO₂ (azul).", facts: () => [["ar ao nível do mar, PO₂", `cerca de ${M.PP.air.o2} mm Hg`]] },
  ohCurve: { text: "A curva de dissociação da oxiemoglobina.", facts: () => [[`a ${M.PP.arterial.o2} mm Hg`, `cerca de ${sat(M.PP.arterial.o2)}%`], [`a ${M.PP.venous.o2} mm Hg`, `cerca de ${sat(M.PP.venous.o2)}%`]] },
  shifted: { text: "A curva deslocada para a direita (ilustrativo): o efeito Bohr.", facts: () => [["causado por", "mais CO₂, pH mais baixo, temperatura mais alta"]] },
  ohPoints: { text: "Saturação nos pulmões e nos tecidos em repouso.", facts: () => [["liberado em repouso", `cerca de ${sat(M.PP.arterial.o2) - sat(M.PP.venous.o2)} pontos percentuais`]] },
  medullaB: { text: "Os centros respiratórios do bulbo e da ponte.", facts: () => [["frequência em repouso", `cerca de ${M.RATE[0]}–${M.RATE[1]} respirações/min`]] },
  chemo: { text: "Quimiorreceptores: centrais (bulbo) e periféricos (corpos aórticos e carotídeos).", facts: () => [["sinal principal", "CO₂, detectado como H⁺"]] },
  lungsC: { text: "Os pulmões, respirando no ritmo definido pelo bulbo.", facts: s => { const c = M.ctlAt(M.U(s, 'control')); return [["taxa atual", c.rate ? `${Math.round(c.rate)} breaths/min` : 'holding']]; } },
  co2Meter: { text: "PCO₂ do sangue (alça ilustrativa).", facts: s => [['now', `${M.ctlAt(M.U(s, 'control')).co2.toFixed(0)} mm Hg`], ['normal', "cerca de 40 mm Hg"]] },
};
