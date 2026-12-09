export function mountHeroSpecimen(container, onOpenLab) {
  if (!container) return;
  const stage = container.querySelector("#specimen-stage");
  const caption = container.querySelector("#specimen-caption");
  const openBtn = container.querySelector("#specimen-open-lab");
  const tabs = container.querySelectorAll("[data-spec]");
  if (!stage || !caption) return;

  let current = "dc";

  function draw(mode) {
    current = mode;
    tabs.forEach((t) => {
      const on = t.dataset.spec === mode;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (mode === "dc") {
      stage.innerHTML = `<svg class="specimen-svg" viewBox="0 0 320 148" width="320" height="148" role="img" aria-label="2024 ZH ellenálláshálózat">
        <line x1="24" y1="74" x2="68" y2="74" stroke="#E2E8F0" stroke-width="2"/>
        <circle cx="24" cy="74" r="3.5" fill="#F59E0B"/>
        <path d="M68 74 L68 38 L92 38 M152 38 L178 38 L178 74" fill="none" stroke="#E2E8F0" stroke-width="1.8"/>
        <path d="M68 74 L92 74 M152 74 L178 74" fill="none" stroke="#E2E8F0" stroke-width="1.8"/>
        <rect x="92" y="28" width="60" height="20" rx="3" fill="#172436" stroke="#F59E0B" stroke-width="1.6"/>
        <text x="122" y="42" text-anchor="middle" font-size="11" font-family="ui-monospace, monospace" fill="#FCD34D">R1=5Ω</text>
        <rect x="92" y="64" width="60" height="20" rx="3" fill="#172436" stroke="#F59E0B" stroke-width="1.6"/>
        <text x="122" y="78" text-anchor="middle" font-size="11" font-family="ui-monospace, monospace" fill="#FCD34D">R2=45Ω</text>
        <line x1="178" y1="56" x2="198" y2="56" stroke="#E2E8F0" stroke-width="1.8"/>
        <rect x="198" y="46" width="62" height="20" rx="3" fill="#13263A" stroke="#38BDF8" stroke-width="1.6"/>
        <text x="229" y="60" text-anchor="middle" font-size="11" font-family="ui-monospace, monospace" fill="#7DD3FC">R3=5.5Ω</text>
        <path d="M260 56 L282 56 L282 114 L204 114 M136 114 L46 114 L46 74" fill="none" stroke="#E2E8F0" stroke-width="1.8"/>
        <rect x="136" y="104" width="68" height="20" rx="3" fill="#2A1B14" stroke="#FB923C" stroke-width="1.6"/>
        <text x="170" y="118" text-anchor="middle" font-size="11" font-family="ui-monospace, monospace" fill="#FDBA74">R4=10Ω</text>
        <line x1="282" y1="74" x2="300" y2="74" stroke="#E2E8F0" stroke-width="2"/>
        <circle cx="300" cy="74" r="3.5" fill="#F59E0B"/>
      </svg>`;
      caption.textContent = "R_e = 5 Ω · (5 ∥ 45 + 5,5) ∥ 10";
    } else if (mode === "rlc") {
      stage.innerHTML = `<svg class="specimen-svg" viewBox="0 0 320 148" width="320" height="148" role="img" aria-label="Soros RLC fázisdiagram">
        <line x1="60" y1="126" x2="290" y2="126" stroke="#64748B" stroke-width="1.2"/>
        <line x1="60" y1="14" x2="60" y2="134" stroke="#64748B" stroke-width="1.2"/>
        <line x1="60" y1="126" x2="220" y2="126" stroke="#F59E0B" stroke-width="3"/>
        <line x1="220" y1="126" x2="220" y2="36" stroke="#38BDF8" stroke-width="2.5"/>
        <line x1="60" y1="126" x2="220" y2="36" stroke="#FDBA74" stroke-width="2.5" stroke-dasharray="5 3"/>
        <text x="140" y="141" text-anchor="middle" font-size="11" font-family="ui-monospace, monospace" fill="#FCD34D">R = 80 Ω</text>
        <text x="228" y="84" font-size="11" font-family="ui-monospace, monospace" fill="#7DD3FC">X = 60 Ω</text>
        <text x="132" y="68" font-size="11" font-family="ui-monospace, monospace" fill="#FDBA74">|Z| = 100 Ω</text>
      </svg>`;
      caption.textContent = "|Z| = √(R² + (X_L − X_C)²) = 100 Ω · φ = 36,9°";
    } else {
      stage.innerHTML = `<svg class="specimen-svg" viewBox="0 0 320 148" width="320" height="148" role="img" aria-label="Gyűjtőlencse sugármenet">
        <line x1="16" y1="74" x2="304" y2="74" stroke="#64748B" stroke-width="1.2"/>
        <ellipse cx="160" cy="74" rx="8" ry="52" fill="rgba(56, 189, 248, 0.18)" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="110" cy="74" r="3" fill="#38BDF8"/><text x="110" y="90" text-anchor="middle" font-size="10" fill="#7DD3FC">F</text>
        <circle cx="210" cy="74" r="3" fill="#38BDF8"/><text x="210" y="90" text-anchor="middle" font-size="10" fill="#7DD3FC">F'</text>
        <line x1="56" y1="74" x2="56" y2="36" stroke="#F1F5F9" stroke-width="2.5"/>
        <polyline points="56,36 160,36 264,112" fill="none" stroke="#F59E0B" stroke-width="1.8"/>
        <line x1="56" y1="36" x2="264" y2="112" stroke="#38BDF8" stroke-width="1.6"/>
        <line x1="264" y1="74" x2="264" y2="112" stroke="#F59E0B" stroke-width="2.5"/>
      </svg>`;
      caption.textContent = "1/f = 1/t + 1/k · t > f → valódi, fordított kép";
    }
  }

  tabs.forEach((t) => t.addEventListener("click", () => draw(t.dataset.spec)));
  openBtn?.addEventListener("click", () => {
    const map = { dc: "dc-circuit", rlc: "ac-rlc", lens: "optics" };
    onOpenLab?.(map[current] || "dc-circuit");
  });
  draw("dc");
}

function num(v, d = 2) {
  return Number.isFinite(v) ? Number(v.toFixed(d)).toString().replace(".", ",") : "∞";
}

export function mountLab(container, labId) {
  if (!container) return;
  container.innerHTML = "";

  if (labId === "dc-circuit") {
    let r1 = 5, r2 = 45, r3 = 5.5, r4 = 10, u = 24;
    container.innerHTML = `
      <div class="lab-controls-grid">
        <label class="lab-field"><span>R₁ párhuzamos (Ω)</span><input type="range" min="1" max="60" step="0.5" value="${r1}" data-k="r1"><output data-o="r1">${r1} Ω</output></label>
        <label class="lab-field"><span>R₂ párhuzamos (Ω)</span><input type="range" min="1" max="60" step="0.5" value="${r2}" data-k="r2"><output data-o="r2">${r2} Ω</output></label>
        <label class="lab-field"><span>R₃ soros (Ω)</span><input type="range" min="0" max="40" step="0.5" value="${r3}" data-k="r3"><output data-o="r3">${r3} Ω</output></label>
        <label class="lab-field"><span>R₄ alsó ág (Ω)</span><input type="range" min="1" max="60" step="0.5" value="${r4}" data-k="r4"><output data-o="r4">${r4} Ω</output></label>
        <label class="lab-field"><span>U_be (V)</span><input type="range" min="1" max="48" step="1" value="${u}" data-k="u"><output data-o="u">${u} V</output></label>
      </div>
      <div class="lab-presets" style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
        <button type="button" class="lab-pill" data-p="zh24">2024 ZH (5∥45+5,5)∥10</button>
        <button type="button" class="lab-pill" data-p="gyak">2. ZH gyak (10∥40+22)∥20</button>
      </div>
      <div class="svg-stage" style="padding:12px;margin:10px 0" data-svg></div>
      <div class="lab-readout" data-out></div>
    `;
    const svgBox = container.querySelector("[data-svg]");
    const out = container.querySelector("[data-out]");
    function update() {
      const r12 = (r1 * r2) / (r1 + r2);
      const rTop = r12 + r3;
      const re = (rTop * r4) / (rTop + r4);
      const iTot = u / re;
      const iTop = u / rTop;
      const iBot = u / r4;
      const uR3 = iTop * r3;
      const u12 = iTop * r12;
      svgBox.innerHTML = `<svg viewBox="0 0 360 148" width="360" height="148" class="lab-svg" role="img" aria-label="Élő egyenáramú hálózat és árameloszlás">
        <line x1="20" y1="74" x2="64" y2="74" stroke="#E2E8F0" stroke-width="2"/>
        <circle cx="20" cy="74" r="3.5" fill="#F59E0B"/>
        <path d="M64 74 L64 38 L88 38 M154 38 L180 38 L180 74" fill="none" stroke="#E2E8F0" stroke-width="1.8"/>
        <path d="M64 74 L88 74 M154 74 L180 74" fill="none" stroke="#E2E8F0" stroke-width="1.8"/>
        <rect x="88" y="28" width="66" height="20" rx="3" fill="#172436" stroke="#F59E0B" stroke-width="1.6"/>
        <text x="121" y="42" text-anchor="middle" font-size="10.5" font-family="ui-monospace, monospace" fill="#FCD34D">R1=${num(r1,1)}Ω</text>
        <rect x="88" y="64" width="66" height="20" rx="3" fill="#172436" stroke="#F59E0B" stroke-width="1.6"/>
        <text x="121" y="78" text-anchor="middle" font-size="10.5" font-family="ui-monospace, monospace" fill="#FCD34D">R2=${num(r2,1)}Ω</text>
        <line x1="180" y1="56" x2="202" y2="56" stroke="#E2E8F0" stroke-width="1.8"/>
        <rect x="202" y="46" width="68" height="20" rx="3" fill="#13263A" stroke="#38BDF8" stroke-width="1.6"/>
        <text x="236" y="60" text-anchor="middle" font-size="10.5" font-family="ui-monospace, monospace" fill="#7DD3FC">R3=${num(r3,1)}Ω</text>
        <path d="M270 56 L296 56 L296 114 L208 114 M134 114 L42 114 L42 74" fill="none" stroke="#E2E8F0" stroke-width="1.8"/>
        <rect x="134" y="104" width="74" height="20" rx="3" fill="#2A1B14" stroke="#FB923C" stroke-width="1.6"/>
        <text x="171" y="118" text-anchor="middle" font-size="10.5" font-family="ui-monospace, monospace" fill="#FDBA74">R4=${num(r4,1)}Ω</text>
        <line x1="296" y1="74" x2="340" y2="74" stroke="#E2E8F0" stroke-width="2"/>
        <circle cx="340" cy="74" r="3.5" fill="#F59E0B"/>
        <text x="20" y="16" font-size="10.5" font-family="ui-monospace, monospace" fill="#FCD34D">U=${u}V · I_fő=${num(iTot)}A</text>
        <text x="195" y="16" font-size="10.5" font-family="ui-monospace, monospace" fill="#7DD3FC">I_f=${num(iTop)}A · I_a=${num(iBot)}A</text>
        <text x="20" y="140" font-size="10.5" font-family="ui-monospace, monospace" fill="#CBD5E1">R_e=${num(re)}Ω · U₁₂=${num(u12)}V · U₃=${num(uR3)}V</text>
      </svg>`;
      out.innerHTML = `<p class="mono-tag">R₁₂ = ${num(r12)} Ω · Felső ág R₁₂+R₃ = ${num(rTop)} Ω · <strong>R_e = ${num(re)} Ω</strong></p>
        <p class="lab-note">Főáram I = ${num(iTot)} A · Felső ág I_felső = ${num(iTop)} A · Alsó ág I_alsó = ${num(iBot)} A · R₁∥R₂ feszültsége U₁₂ = ${num(u12)} V · Összteljesítmény P = ${num(u * iTot)} W.</p>`;
    }
    container.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const val = parseFloat(inp.value);
        if (inp.dataset.k === "r1") r1 = val;
        if (inp.dataset.k === "r2") r2 = val;
        if (inp.dataset.k === "r3") r3 = val;
        if (inp.dataset.k === "r4") r4 = val;
        if (inp.dataset.k === "u") u = val;
        container.querySelector(`[data-o="${inp.dataset.k}"]`).textContent = `${val} ${inp.dataset.k === "u" ? "V" : "Ω"}`;
        update();
      });
    });
    container.querySelectorAll("[data-p]").forEach((b) => {
      b.addEventListener("click", () => {
        const vals = b.dataset.p === "zh24" ? { r1: 5, r2: 45, r3: 5.5, r4: 10, u: 24 } : { r1: 10, r2: 40, r3: 22, r4: 20, u: 24 };
        ({ r1, r2, r3, r4, u } = vals);
        for (const [k, v] of Object.entries(vals)) {
          container.querySelector(`[data-k="${k}"]`).value = v;
          container.querySelector(`[data-o="${k}"]`).textContent = `${v} ${k === "u" ? "V" : "Ω"}`;
        }
        update();
      });
    });
    update();
    return;
  }

  if (labId === "magnetic") {
    let B = 0.5, I = 1, lCm = 30, alpha = 60;
    container.innerHTML = `
      <div class="lab-controls-grid">
        <label class="lab-field"><span>B (T)</span><input type="range" min="0.1" max="2" step="0.1" value="${B}" data-k="B"><output data-o="B">${B} T</output></label>
        <label class="lab-field"><span>Áram I (A)</span><input type="range" min="0.5" max="10" step="0.5" value="${I}" data-k="I"><output data-o="I">${I} A</output></label>
        <label class="lab-field"><span>Vezető hossza l (cm)</span><input type="range" min="5" max="150" step="5" value="${lCm}" data-k="l"><output data-o="l">${lCm} cm</output></label>
        <label class="lab-field"><span>Bezárt szög α (°)</span><input type="range" min="0" max="90" step="5" value="${alpha}" data-k="a"><output data-o="a">${alpha}°</output></label>
      </div>
      <div class="svg-stage" style="padding:12px;margin:10px 0" data-svg></div>
      <div class="lab-readout" data-out></div>
    `;
    const svgBox = container.querySelector("[data-svg]");
    const out = container.querySelector("[data-out]");
    function update() {
      const lM = lCm / 100;
      const F = B * I * lM * Math.sin((alpha * Math.PI) / 180);
      const R = lM / (2 * Math.PI);
      const mu0 = 4 * Math.PI * 1e-7;
      const B_loop = (mu0 * I) / (2 * R);
      const rad = (alpha * Math.PI) / 180;
      const x2 = 160 + Math.cos(rad) * 80;
      const y2 = 70 - Math.sin(rad) * 55;
      const fLen = Math.min(48, Math.max(8, F * 65));
      svgBox.innerHTML = `<svg viewBox="0 0 360 130" width="360" height="130" class="lab-svg" role="img" aria-label="Mágneses tér és vezető">
        <line x1="28" y1="84" x2="320" y2="84" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4 3"/>
        <text x="304" y="98" font-size="11" font-family="ui-monospace, monospace" fill="#7DD3FC">B=${num(B,1)}T</text>
        <line x1="160" y1="84" x2="${x2.toFixed(1)}" y2="${(y2 + 14).toFixed(1)}" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
        <text x="${(x2 + 8).toFixed(1)}" y="${(y2 + 14).toFixed(1)}" font-size="11" font-family="ui-monospace, monospace" fill="#FCD34D">I=${num(I,1)}A (${alpha}°)</text>
        <line x1="160" y1="84" x2="160" y2="${(84 - fLen).toFixed(1)}" stroke="#FDBA74" stroke-width="2.5" stroke-dasharray="3 2"/>
        <circle cx="160" cy="${(84 - fLen).toFixed(1)}" r="3.5" fill="#FDBA74"/>
        <text x="168" y="${(84 - fLen + 4).toFixed(1)}" font-size="10.5" font-family="ui-monospace, monospace" fill="#FDBA74">F=${num(F,3)}N</text>
      </svg>`;
      out.innerHTML = `<p class="mono-tag">Lorentz-erő F = B·I·l·sin(α) = <strong>${num(F, 4)} N</strong></p>
        <p class="lab-note">Ha ebből a l = ${lCm} cm-es drótból körhurkot hajlítunk: sugár R = l/(2π) = ${num(R * 100, 2)} cm → körhurok középpontján B = μ₀I/(2R) = <strong>${(B_loop * 1e6).toFixed(2)} μT</strong>.</p>`;
    }
    container.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const v = parseFloat(inp.value);
        if (inp.dataset.k === "B") B = v;
        if (inp.dataset.k === "I") I = v;
        if (inp.dataset.k === "l") lCm = v;
        if (inp.dataset.k === "a") alpha = v;
        container.querySelector(`[data-o="${inp.dataset.k}"]`).textContent = `${v}${inp.dataset.k === "a" ? "°" : inp.dataset.k === "l" ? " cm" : inp.dataset.k === "B" ? " T" : " A"}`;
        update();
      });
    });
    update();
    return;
  }

  if (labId === "ac-rlc") {
    let R = 80, Lmh = 191, Cuf = 53, f = 50, U = 230;
    container.innerHTML = `
      <div class="lab-controls-grid">
        <label class="lab-field"><span>R (Ω)</span><input type="range" min="10" max="200" step="5" value="${R}" data-k="R"><output data-o="R">${R} Ω</output></label>
        <label class="lab-field"><span>L (mH)</span><input type="range" min="1" max="600" step="5" value="${Lmh}" data-k="L"><output data-o="L">${Lmh} mH</output></label>
        <label class="lab-field"><span>C (μF)</span><input type="range" min="1" max="200" step="1" value="${Cuf}" data-k="C"><output data-o="C">${Cuf} μF</output></label>
        <label class="lab-field"><span>f (Hz)</span><input type="range" min="10" max="400" step="5" value="${f}" data-k="f"><output data-o="f">${f} Hz</output></label>
      </div>
      <div class="svg-stage" style="padding:12px;margin:10px 0" data-svg></div>
      <div class="lab-readout" data-out></div>
    `;
    const svgBox = container.querySelector("[data-svg]");
    const out = container.querySelector("[data-out]");
    function update() {
      const w = 2 * Math.PI * f;
      const L = Lmh * 1e-3, C = Cuf * 1e-6;
      const XL = w * L;
      const XC = 1 / (w * C);
      const X = XL - XC;
      const Z = Math.hypot(R, X);
      const phi = (Math.atan2(X, R) * 180) / Math.PI;
      const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
      const I = U / Z;

      // Phasor triangle (left half x: 20..165)
      const scaleZ = 92 / Math.max(Z, 40);
      const pxR = Math.max(18, R * scaleZ);
      const pxX = Math.max(-52, Math.min(52, X * scaleZ));
      const baseY = 82;
      const tipX = 24 + pxR;
      const tipY = baseY - pxX;

      // Resonance curve I(freq) from 10..400 Hz (right half x: 196..364, y: 20..126)
      const iMax = U / R;
      const pts = [];
      for (let ff = 10; ff <= 400; ff += 6) {
        const ww = 2 * Math.PI * ff;
        const zz = Math.hypot(R, ww * L - 1 / (ww * C));
        const ii = U / zz;
        const gx = 196 + ((ff - 10) / 390) * 164;
        const gy = 124 - (ii / iMax) * 96;
        pts.push(`${gx.toFixed(1)},${gy.toFixed(1)}`);
      }
      const curX = 196 + ((f - 10) / 390) * 164;
      const curY = 124 - (I / iMax) * 96;
      const f0Clamped = Math.max(10, Math.min(400, f0));
      const f0X = 196 + ((f0Clamped - 10) / 390) * 164;

      svgBox.innerHTML = `<svg viewBox="0 0 380 148" width="380" height="148" class="lab-svg" role="img" aria-label="RLC fázisdiagram és rezonanciagörbe">
        <line x1="20" y1="${baseY}" x2="170" y2="${baseY}" stroke="#64748B" stroke-width="1"/>
        <line x1="24" y1="18" x2="24" y2="136" stroke="#64748B" stroke-width="1"/>
        <line x1="24" y1="${baseY}" x2="${tipX.toFixed(1)}" y2="${baseY}" stroke="#F59E0B" stroke-width="3"/>
        <line x1="${tipX.toFixed(1)}" y1="${baseY}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" stroke="#38BDF8" stroke-width="2.5"/>
        <line x1="24" y1="${baseY}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" stroke="#FDBA74" stroke-width="2.2" stroke-dasharray="4 3"/>
        <text x="24" y="14" font-size="10" font-family="ui-monospace, monospace" fill="#CBD5E1">Fázor |Z|=${num(Z,0)}Ω (${num(phi,1)}°)</text>
        <text x="24" y="143" font-size="10" font-family="ui-monospace, monospace" fill="#FCD34D">R=${R}Ω</text>
        <text x="90" y="143" font-size="10" font-family="ui-monospace, monospace" fill="#7DD3FC">X=${num(X,0)}Ω</text>

        <line x1="196" y1="124" x2="366" y2="124" stroke="#64748B" stroke-width="1.2"/>
        <line x1="196" y1="18" x2="196" y2="128" stroke="#64748B" stroke-width="1.2"/>
        ${f0 >= 10 && f0 <= 400 ? `<line x1="${f0X.toFixed(1)}" y1="22" x2="${f0X.toFixed(1)}" y2="124" stroke="#38BDF8" stroke-width="1.2" stroke-dasharray="3 3"/>` : ""}
        <polyline points="${pts.join(" ")}" fill="none" stroke="#38BDF8" stroke-width="2.2"/>
        <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="4.5" fill="#F59E0B" stroke="#0B1018" stroke-width="1.5"/>
        <text x="196" y="14" font-size="10" font-family="ui-monospace, monospace" fill="#7DD3FC">I(f) görbe · f₀=${num(f0,1)} Hz</text>
        <text x="196" y="143" font-size="10" font-family="ui-monospace, monospace" fill="#FCD34D">f=${f}Hz → I=${num(I)}A</text>
      </svg>`;
      out.innerHTML = `<p class="mono-tag">X_L = ${num(XL)} Ω · X_C = ${num(XC)} Ω · <strong>|Z| = ${num(Z)} Ω</strong> · φ = ${num(phi, 1)}°</p>
        <p class="lab-note">U = 230 V mellett I_eff = ${num(I)} A · Thomson-rezonancia f₀ = 1/(2π√LC) = <strong>${num(f0, 1)} Hz</strong> (rezonancián |Z|_min = R = ${R} Ω!).</p>`;
    }
    container.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const v = parseFloat(inp.value);
        if (inp.dataset.k === "R") R = v;
        if (inp.dataset.k === "L") Lmh = v;
        if (inp.dataset.k === "C") Cuf = v;
        if (inp.dataset.k === "f") f = v;
        const unit = inp.dataset.k === "R" ? " Ω" : inp.dataset.k === "L" ? " mH" : inp.dataset.k === "C" ? " μF" : " Hz";
        container.querySelector(`[data-o="${inp.dataset.k}"]`).textContent = `${v}${unit}`;
        update();
      });
    });
    update();
    return;
  }

  if (labId === "optics") {
    let f = 40, t = 50, n = 1.5, alpha = 30;
    container.innerHTML = `
      <div class="lab-controls-grid">
        <label class="lab-field"><span>Fókusztávolság f (cm)</span><input type="range" min="10" max="60" step="2" value="${f}" data-k="f"><output data-o="f">${f} cm</output></label>
        <label class="lab-field"><span>Tárgytávolság t (cm)</span><input type="range" min="6" max="100" step="2" value="${t}" data-k="t"><output data-o="t">${t} cm</output></label>
        <label class="lab-field"><span>Közeg törésmutató n</span><input type="range" min="1.0" max="2.0" step="0.05" value="${n}" data-k="n"><output data-o="n">${n}</output></label>
        <label class="lab-field"><span>Beesési szög α (°)</span><input type="range" min="0" max="85" step="5" value="${alpha}" data-k="a"><output data-o="a">${alpha}°</output></label>
      </div>
      <div class="svg-stage" style="padding:12px;margin:10px 0" data-svg></div>
      <div class="lab-readout" data-out></div>
    `;
    const svgBox = container.querySelector("[data-svg]");
    const out = container.querySelector("[data-out]");
    function update() {
      const k = t === f ? Infinity : (f * t) / (t - f);
      const N = Number.isFinite(k) ? -k / t : Infinity;
      const kind = !Number.isFinite(k) ? "végtelenben (párhuzamos sugarak)" : k > 0 ? "Valódi, fordított kép (ernyőn felfogható)" : "Virtuális, egyenes állású kép (csak szemmel látható)";
      const beta = (Math.asin(Math.sin((alpha * Math.PI) / 180) / n) * 180) / Math.PI;
      const brewster = (Math.atan(n) * 180) / Math.PI;
      const crit = n > 1 ? (Math.asin(1 / n) * 180) / Math.PI : 90;

      // Scale optical axis around lens at cx = 190
      const cx = 190, cy = 74;
      const maxDist = Math.max(100, t * 1.15, Number.isFinite(k) ? Math.min(220, Math.abs(k) * 1.15) : 120, f * 1.3);
      const pxPerCm = 156 / maxDist;
      const fPx = f * pxPerCm;
      const tPx = t * pxPerCm;
      const objX = cx - tPx;
      const objTopY = cy - 30;
      let imgHtml = "";
      if (!Number.isFinite(k)) {
        const slope = (cy - objTopY) / tPx;
        imgHtml = `
          <polyline points="${objX.toFixed(1)},${objTopY} ${cx},${objTopY} 365,${(objTopY + (365 - cx) * (30 / fPx)).toFixed(1)}" fill="none" stroke="#F59E0B" stroke-width="1.8"/>
          <line x1="${objX.toFixed(1)}" y1="${objTopY}" x2="365" y2="${(cy + (365 - cx) * slope).toFixed(1)}" stroke="#38BDF8" stroke-width="1.6"/>
        `;
      } else {
        const kClamped = Math.max(-220, Math.min(220, k));
        const imgX = cx + kClamped * pxPerCm;
        const imgH = Math.max(-56, Math.min(56, 30 * (kClamped / t)));
        const imgTipY = cy + imgH;
        const dashed = k < 0 ? 'stroke-dasharray="4 3"' : "";
        imgHtml = `
          <polyline points="${objX.toFixed(1)},${objTopY} ${cx},${objTopY} ${(cx + fPx).toFixed(1)},${cy} ${k > 0 ? `${imgX.toFixed(1)},${imgTipY.toFixed(1)}` : ""}" fill="none" stroke="#F59E0B" stroke-width="1.8"/>
          ${k < 0 ? `<line x1="${cx}" y1="${objTopY}" x2="${imgX.toFixed(1)}" y2="${imgTipY.toFixed(1)}" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="4 3"/>` : ""}
          <line x1="${objX.toFixed(1)}" y1="${objTopY}" x2="${k > 0 ? imgX.toFixed(1) : "355"}" y2="${k > 0 ? imgTipY.toFixed(1) : (cy + (355 - cx) * (30 / tPx)).toFixed(1)}" stroke="#38BDF8" stroke-width="1.6"/>
          ${k < 0 ? `<line x1="${objX.toFixed(1)}" y1="${objTopY}" x2="${imgX.toFixed(1)}" y2="${imgTipY.toFixed(1)}" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="4 3"/>` : ""}
          <line x1="${imgX.toFixed(1)}" y1="${cy}" x2="${imgX.toFixed(1)}" y2="${imgTipY.toFixed(1)}" stroke="#F59E0B" stroke-width="2.6" ${dashed}/>
        `;
      }

      svgBox.innerHTML = `<svg viewBox="0 0 380 148" width="380" height="148" class="lab-svg" role="img" aria-label="Élő gyűjtőlencse sugármenet">
        <line x1="14" y1="${cy}" x2="366" y2="${cy}" stroke="#64748B" stroke-width="1.2"/>
        <ellipse cx="${cx}" cy="${cy}" rx="7" ry="54" fill="rgba(56, 189, 248, 0.16)" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="${(cx - fPx).toFixed(1)}" cy="${cy}" r="3" fill="#38BDF8"/><text x="${(cx - fPx).toFixed(1)}" y="${cy + 14}" text-anchor="middle" font-size="10" fill="#7DD3FC">F</text>
        <circle cx="${(cx + fPx).toFixed(1)}" cy="${cy}" r="3" fill="#38BDF8"/><text x="${(cx + fPx).toFixed(1)}" y="${cy + 14}" text-anchor="middle" font-size="10" fill="#7DD3FC">F'</text>
        <line x1="${objX.toFixed(1)}" y1="${cy}" x2="${objX.toFixed(1)}" y2="${objTopY}" stroke="#F1F5F9" stroke-width="2.6"/>
        ${imgHtml}
        <text x="16" y="16" font-size="10.5" font-family="ui-monospace, monospace" fill="#FCD34D">t=${t}cm · f=${f}cm · k=${num(k,1)}cm · N=${num(N,2)}×</text>
      </svg>`;
      out.innerHTML = `<p class="mono-tag">Képtávolság k = <strong>${num(k, 1)} cm</strong> · Nagyítás N = ${num(N, 2)}× (${kind})</p>
        <p class="lab-note">Snellius (levegő → közeg n=${n}): törési szög β = ${num(beta, 1)}° · Brewster-szög α_B = ${num(brewster, 1)}° · Teljes visszaverődés határszöge (közeg → levegő) α_h = ${num(crit, 1)}°.</p>`;
    }
    container.querySelectorAll("input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const v = parseFloat(inp.value);
        if (inp.dataset.k === "f") f = v;
        if (inp.dataset.k === "t") t = v;
        if (inp.dataset.k === "n") n = v;
        if (inp.dataset.k === "a") alpha = v;
        const unit = inp.dataset.k === "a" ? "°" : inp.dataset.k === "n" ? "" : " cm";
        container.querySelector(`[data-o="${inp.dataset.k}"]`).textContent = `${v}${unit}`;
        update();
      });
    });
    update();
    return;
  }

  // semiconductor
  let uSup = 12, count = 3, uf = 2.0, iMa = 20, mode = "series";
  container.innerHTML = `
    <div class="lab-controls-grid">
      <label class="lab-field"><span>Tápfeszültség U (V)</span><input type="range" min="3" max="24" step="1" value="${uSup}" data-k="u"><output data-o="u">${uSup} V</output></label>
      <label class="lab-field"><span>LED-ek száma (db)</span><input type="range" min="1" max="5" step="1" value="${count}" data-k="c"><output data-o="c">${count} db</output></label>
      <label class="lab-field"><span>Nyitófeszültség U_f (V)</span><input type="range" min="1.6" max="3.4" step="0.1" value="${uf}" data-k="uf"><output data-o="uf">${uf} V</output></label>
      <label class="lab-field"><span>LED üzemi áram (mA)</span><input type="range" min="10" max="240" step="10" value="${iMa}" data-k="i"><output data-o="i">${iMa} mA</output></label>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
      <button type="button" class="lab-pill is-active" data-m="series">Soros LED-ek (pl. 2024 ZH 4.)</button>
      <button type="button" class="lab-pill" data-m="parallel">Párhuzamos LED-ek (pl. Gyakorló 5.)</button>
    </div>
    <div class="svg-stage" style="padding:12px;margin:10px 0" data-svg></div>
    <div class="lab-readout" data-out></div>
  `;
  const svgBox = container.querySelector("[data-svg]");
  const out = container.querySelector("[data-out]");
  function update() {
    const uLed = mode === "series" ? count * uf : uf;
    const iTotA = (mode === "series" ? iMa : count * iMa) / 1000;
    const uRes = uSup - uLed;
    const lamNm = Math.round(1240 / uf);
    const color = lamNm > 620 ? "vörös" : lamNm > 585 ? "narancs/sárga" : lamNm > 500 ? "zöld" : "kék/ibolya";
    const ledHex = lamNm > 620 ? "#EF4444" : lamNm > 585 ? "#F59E0B" : lamNm > 500 ? "#10B981" : "#38BDF8";

    // Plot I-U characteristic curve + load line (x: 42..350 for 0..maxU, y: 122..22 for 0..maxI)
    const maxU = Math.max(uSup, uLed + 2, 12);
    const maxImA = Math.max(iTotA * 1000 * 1.45, 80);
    const mapX = (uv) => 42 + (uv / maxU) * 304;
    const mapY = (ima) => 122 - Math.min(1, ima / maxImA) * 96;
    const kneePts = [];
    for (let uStep = 0; uStep <= maxU; uStep += maxU / 40) {
      const iCurve = uStep < uLed * 0.8 ? 0.5 : (iTotA * 1000) * Math.exp((uStep - uLed) * 2.2);
      kneePts.push(`${mapX(uStep).toFixed(1)},${mapY(iCurve).toFixed(1)}`);
    }

    let loadLine = "";
    let qDot = "";
    if (uRes > 0) {
      const R = uRes / iTotA;
      const iShortMa = (uSup / R) * 1000;
      loadLine = `<line x1="${mapX(0).toFixed(1)}" y1="${mapY(iShortMa).toFixed(1)}" x2="${mapX(uSup).toFixed(1)}" y2="${mapY(0).toFixed(1)}" stroke="#38BDF8" stroke-width="2" stroke-dasharray="5 3"/>`;
      qDot = `<circle cx="${mapX(uLed).toFixed(1)}" cy="${mapY(iTotA * 1000).toFixed(1)}" r="5" fill="${ledHex}" stroke="#F8FAFC" stroke-width="1.5"/>`;
    }

    svgBox.innerHTML = `<svg viewBox="0 0 380 148" width="380" height="148" class="lab-svg" role="img" aria-label="LED I-U jelleggörbe és munkapont">
      <line x1="42" y1="122" x2="354" y2="122" stroke="#64748B" stroke-width="1.2"/>
      <line x1="42" y1="18" x2="42" y2="126" stroke="#64748B" stroke-width="1.2"/>
      <polyline points="${kneePts.join(" ")}" fill="none" stroke="${ledHex}" stroke-width="2.6"/>
      ${loadLine}
      ${qDot}
      <text x="46" y="14" font-size="10" font-family="ui-monospace, monospace" fill="#FCD34D">I–U karakterisztika (${mode === "series" ? "soros" : "párhuzamos"}) · U_ny=${num(uLed)}V</text>
      <text x="348" y="138" text-anchor="end" font-size="10" font-family="ui-monospace, monospace" fill="#CBD5E1">U_táp=${uSup}V</text>
      <text x="46" y="138" font-size="10" font-family="ui-monospace, monospace" fill="#7DD3FC">λ≈${lamNm}nm (${color})</text>
    </svg>`;

    if (uRes <= 0) {
      out.innerHTML = `<p class="mono-tag" style="color:#FDBA74">A tápfeszültség (${uSup} V) kisebb vagy egyenlő a LED nyitófeszültségével (${num(uLed)} V) — a LED-ek nem nyitnak ki!</p>`;
      return;
    }
    const R = uRes / iTotA;
    const PR = iTotA * iTotA * R;
    const eta = (uLed / uSup) * 100;
    out.innerHTML = `<p class="mono-tag">Előtét-ellenállás R = <strong>${num(R, 1)} Ω</strong> · P_R = ${num(PR, 3)} W · Hatásfok η = <strong>${num(eta, 1)}%</strong></p>
      <p class="lab-note">Fotonenergia E_f ≈ ${num(uf, 1)} eV → becsült hullámhossz λ ≈ hc/E_f ≈ <strong>${lamNm} nm (${color})</strong>.</p>`;
  }
  container.querySelectorAll("input").forEach((inp) => {
    inp.addEventListener("input", () => {
      const v = parseFloat(inp.value);
      if (inp.dataset.k === "u") uSup = v;
      if (inp.dataset.k === "c") count = v;
      if (inp.dataset.k === "uf") uf = v;
      if (inp.dataset.k === "i") iMa = v;
      const unit = inp.dataset.k === "c" ? " db" : inp.dataset.k === "i" ? " mA" : " V";
      container.querySelector(`[data-o="${inp.dataset.k}"]`).textContent = `${v}${unit}`;
      update();
    });
  });
  container.querySelectorAll("[data-m]").forEach((b) => {
    b.addEventListener("click", () => {
      mode = b.dataset.m;
      container.querySelectorAll("[data-m]").forEach((x) => x.classList.toggle("is-active", x === b));
      update();
    });
  });
  update();
}
