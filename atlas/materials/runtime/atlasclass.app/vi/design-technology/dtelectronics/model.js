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
  ["vòng hở", "không hồi tiếp: đầu ra không bao giờ được đo", "bộ hẹn giờ của máy nướng bánh mì, lò vi sóng, máy giặt cơ bản"],
  ["vòng kín", "hồi tiếp: một cảm biến đo đầu ra và quá trình xử lí tự hiệu chỉnh", "một bộ điều nhiệt, hệ thống kiểm soát hành trình, một máy ảnh tự động lấy nét"],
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
export const SWITCHES = [["công tắc nhấn", "được nhấn bằng ngón tay: chuông cửa, bàn phím"], ['microswitch', "một cần gạt đóng nó lại: một cánh cửa đang khép, một giới hạn hành trình"], ["công tắc lưỡi gà", "được đóng bằng nam châm: chuông báo động cửa ra vào và cửa sổ"], ["công tắc nghiêng", "một quả bóng hoặc thủy ngân đóng mạch khi nghiêng"]];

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
export const ACTUATORS = [["động cơ DC", "quay liên tục; tốc độ do điện áp hoặc PWM đặt, đổi chiều bằng cách đảo cực"], ["động cơ bước", "quay theo từng bước chính xác (thường 1.8°, 200 bước mỗi vòng): máy in 3D"], ['servo', "quay đến một góc do độ rộng xung của nó đặt, và giữ nguyên ở đó"], ['solenoid', "một cuộn dây kéo một lõi trượt: khóa cửa, van"], ['relay', "một dòng điện nhỏ đóng ngắt một dòng điện lớn, được cách li"], ["LED và còi", "đầu ra ánh sáng và âm thanh"]];

// ---------- B3.4 power sources ----------
export const CELLS = [["kiềm (AA)", 1.5, "pin sơ cấp: dùng một lần", 2500], ["NiMH (AA)", 1.2, 'rechargeable', 2000], ['Li-ion', 3.7, "sạc lại được, nhẹ, năng lượng cao", 3000], ["pin cúc áo (CR2032)", 3, "pin sơ cấp, rất nhỏ", 225]];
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
