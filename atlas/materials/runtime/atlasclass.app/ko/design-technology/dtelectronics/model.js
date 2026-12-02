// Electronic systems: every number the pages quote and the figure draws. Circuits are hypothetical worked examples;
// component values are typical (an LDR's resistance from about 1 kΩ in bright light to about 200 kΩ in the dark; an NTC
// thermistor of 10 kΩ at 25 °C with B = 3950 K; a red LED's forward voltage about 2 V).

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const t = clamp01((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (u, a, b) => a + (b - a) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
export const r0 = x => Math.round(x).toString();

export const RUN = { ipo: 16, divider: 12, sensors: 12, transistor: 12, logic: 12, micro: 12, actuators: 12, power: 12, choose: 16 };
export const STILL = { ipo: 11, divider: 3, sensors: 4, transistor: 4.5, logic: 10, micro: 3, actuators: 4, power: 10, choose: 6 };
export const T = (s, k) => (s.reduced ? STILL[k] : frac(s.c / RUN[k]) * RUN[k]);
export const U = (s, k) => T(s, k) / RUN[k];

// ---------- A3.4 systems ----------
export const LOOPS = [
  ["개루프", "피드백 없음: 출력을 전혀 측정하지 않음", "토스터의 타이머, 전자레인지, 기본적인 세탁기"],
  ["폐루프", "피드백: 센서가 출력을 측정하고 처리 과정이 그것을 바로잡습니다", "온도 조절기, 크루즈 컨트롤, 자동 초점 카메라"],
];

// ---------- A3.4 the potential divider ----------
export const vdiv = (vin, r1, r2) => vin * r2 / (r1 + r2);
export const DIV = { vin: 9, r1: 10, r2: 4.7 };                   // V, kΩ, kΩ
DIV.vout = vdiv(DIV.vin, DIV.r1, DIV.r2);
export const DIV_R2 = [1, 20];                                    // kΩ: the figure's variable resistor sweeps between
export const r2At = u => DIV_R2[0] * (DIV_R2[1] / DIV_R2[0]) ** ((1 - Math.cos(2 * Math.PI * u)) / 2);

// ---------- A3.4 sensors ----------
export const LDR = { vin: 5, rf: 10, bright: 1, dark: 200 };      // V, kΩ fixed on top, kΩ (LDR below)
LDR.vBright = vdiv(LDR.vin, LDR.rf, LDR.bright); LDR.vDark = vdiv(LDR.vin, LDR.rf, LDR.dark);
export const ldrR = light => LDR.dark * (LDR.bright / LDR.dark) ** light;   // light 0 (dark) to 1 (bright), on log scales
export const lightAt = u => (1 + Math.cos(2 * Math.PI * u)) / 2;
export const NTC = { r25: 10, B: 3950, rf: 10, vin: 5 };          // kΩ at 25 °C, K; fixed 10 kΩ below the thermistor
export const ntcR = t => NTC.r25 * Math.exp(NTC.B * (1 / (t + 273.15) - 1 / 298.15));
export const ntcV = t => vdiv(NTC.vin, ntcR(t), NTC.rf);
export const SWITCHES = [["누름 스위치", "손가락으로 누릅니다: 초인종, 키보드"], ['microswitch', "레버가 닫아 줍니다: 닫히는 문, 이동 한계"], ["리드 스위치", "자석으로 닫힙니다: 문과 창문 경보기"], ["기울기 스위치", "기울어지면 공이나 수은이 접점을 닫습니다"]];

// ---------- A3.4 the transistor as a switch ----------
export const TR = { vbe: 0.7, rb: 10, hfe: 100, vs: 9, vf: 2, rl: 390, vce: 0.2 };   // V, kΩ, gain, V, V (LED), Ω, V (saturated)
TR.isat = (TR.vs - TR.vf - TR.vce) / TR.rl * 1000;                 // mA through the LED when fully on
TR.ibNeed = TR.isat / TR.hfe; TR.vinNeed = TR.vbe + TR.ibNeed * TR.rb;
export const trAt = vin => { const ib = Math.max(0, (vin - TR.vbe) / TR.rb); return { ib, ic: Math.min(TR.hfe * ib, TR.isat) }; };
export const vinAt = u => 5 * (1 - Math.cos(2 * Math.PI * u)) / 2;

// ---------- A3.4 logic gates ----------
export const GATES = { AND: (a, b) => a & b, OR: (a, b) => a | b, NOT: a => 1 - a, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b };
export const INPUTS = [[0, 0], [0, 1], [1, 0], [1, 1]];
export const logicAt = u => INPUTS[Math.min(Math.floor(u * 4), 3)];

// ---------- B3.4 microcontrollers: ADC and PWM ----------
export const ADC = { bits: 10, vref: 5, vin: DIV.vout };
ADC.levels = 2 ** ADC.bits; ADC.step = ADC.vref / ADC.levels * 1000; ADC.read = Math.round(ADC.vin / ADC.vref * (ADC.levels - 1));
export const PWM = { v: 5, duty: 0.25, f: 500 };                  // V, fraction, Hz
PWM.avg = PWM.v * PWM.duty; PWM.period = 1000 / PWM.f; PWM.on = PWM.period * PWM.duty;
export const dutyAt = u => 0.1 + 0.8 * (1 - Math.cos(2 * Math.PI * u)) / 2;

// ---------- B3.4 actuators: an LED's series resistor; a servo ----------
export const LED = { vs: 9, vf: 2, i: 20, e12: 390 };              // V, V, mA, Ω (next E12 value up)
LED.r = (LED.vs - LED.vf) / (LED.i / 1000); LED.i2 = (LED.vs - LED.vf) / LED.e12 * 1000; LED.p = (LED.i2 / 1000) ** 2 * LED.e12;
export const SERVO = { min: 1, max: 2, deg: 180 };                 // ms pulse for 0° and 180°
export const servoDeg = ms => (ms - SERVO.min) / (SERVO.max - SERVO.min) * SERVO.deg;
export const pulseAt = u => SERVO.min + (SERVO.max - SERVO.min) * (1 - Math.cos(2 * Math.PI * u)) / 2;
export const ACTUATORS = [["DC 모터", "계속 회전하며, 속도는 전압이나 PWM으로 정하고 극성을 바꾸면 반대로 돕니다"], ["스테핑 모터", "정확한 단계로 돕니다(흔히 1.8°, 한 바퀴에 200단계): 3D 프린터"], ['servo', "펄스 폭이 정한 각도로 돌아가 그 자리를 유지합니다"], ['solenoid', "플런저를 끌어당기는 코일: 도어록, 밸브"], ['relay', "작은 전류가 큰 전류를 절연된 상태로 켜고 끕니다"], ["LED와 부저", "빛과 소리 출력"]];

// ---------- B3.4 power sources ----------
export const CELLS = [["알칼리(AA)", 1.5, "일차 전지: 한 번만 사용", 2500], ["NiMH(AA)", 1.2, 'rechargeable', 2000], ['Li-ion', 3.7, "충전 가능, 가볍고 에너지가 큼", 3000], ["코인 전지(CR2032)", 3, "일차 전지, 아주 작음", 225]];
export const PACK = { n: 4, v: 1.5, mah: 2500, i: 125 };          // cells in series, V, mAh, mA drawn
PACK.V = PACK.n * PACK.v; PACK.hours = PACK.mah / PACK.i; PACK.wh = PACK.V * PACK.mah / 1000;
export const cellsAt = u => 1 + Math.min(Math.floor(u * 4), 3);   // cells shown: 1 to 4

// ---------- B3.4 choosing: a greenhouse fan, closed loop with hysteresis ----------
export const FAN = { on: 30, off: 27 };                            // °C
FAN.v = ntcV(FAN.on); FAN.adc = Math.round(FAN.v / ADC.vref * (ADC.levels - 1)); FAN.r = ntcR(FAN.on);
FAN.voff = ntcV(FAN.off); FAN.adcOff = Math.round(FAN.voff / ADC.vref * (ADC.levels - 1));
// the greenhouse warms (fan off) over 60% of each half-loop and cools (fan on) over 40%
export const tempAt = u => { const p = frac(u * 2); return p < 0.6 ? FAN.off + (FAN.on - FAN.off) * smooth(0, 0.6, p) : FAN.on - (FAN.on - FAN.off) * smooth(0.6, 1, p); };
export const fanOn = u => frac(u * 2) >= 0.6;
