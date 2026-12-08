import { LABS_DATA } from "./data/labs-data.js";

export const LAB_META = [
  { id: "smiles", title: "SMILES és vázszerkezet labor", shortTitle: "SMILES dekódoló", moduleId: "bevezetes", moduleLabel: "01. Bevezetés" },
  { id: "conformer", title: "Konformáció: Bután Newman és Ciklohexán szék", shortTitle: "Newman és Szék", moduleId: "nevezektan-konformacio", moduleLabel: "02. Nevezéktan & Konformáció" },
  { id: "cip", title: "CIP R/S és Fischer VCR sztereokémia", shortTitle: "CIP R/S & VCR", moduleId: "izomeria-sztereokemia", moduleLabel: "03. Izoméria & Sztereokémia" },
  { id: "huckel", title: "Hückel 4n+2, Frost-kör és Heterociklusok", shortTitle: "Hückel & Frost", moduleId: "gyurus-aromas", moduleLabel: "04. Gyűrűs & Aromás" },
  { id: "bio", title: "Aminosav pH/pI és DNS/RNS építő", shortTitle: "Ikerion & DNS", moduleId: "biomolekulak", moduleLabel: "05. Biomolekulák" },
  { id: "kinetics", title: "Reakciókinetika, SN1/SN2 és Kontroll", shortTitle: "Kinetika & SN1/SN2", moduleId: "reakciokinetika", moduleLabel: "06–07. Kinetika & Reakciók" },
  { id: "spectro", title: "Multi-spektroszkópiai labor (NMR, IR, MS, UV)", shortTitle: "NMR / IR / MS", moduleId: "spektroszkopia", moduleLabel: "08. Spektroszkópia" }
];

const SVG_NS = "http://www.w3.org/2000/svg";

function esc(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === "className") node.className = v;
    else if (k === "textContent") node.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, String(v));
  }
  for (const ch of [].concat(children)) {
    if (ch === null || ch === undefined) continue;
    node.append(typeof ch === "string" ? document.createTextNode(ch) : ch);
  }
  return node;
}

function svgEl(tag, attrs = {}, children = []) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    node.setAttribute(k, String(v));
  }
  for (const ch of [].concat(children)) {
    if (ch === null || ch === undefined) continue;
    node.append(typeof ch === "string" ? document.createTextNode(ch) : ch);
  }
  return node;
}

/* ========================================================= Exact Butane Curve (kJ/mol) */
function butaneEnergyAt(deg) {
  const r = (deg * Math.PI) / 180;
  return 9.7667 + 3.2667 * Math.cos(r) + 0.7333 * Math.cos(2 * r) + 7.2333 * Math.cos(3 * r);
}

function drawNewmanSvg(angle, width = 220, height = 220) {
  const cx = width / 2;
  const cy = height / 2;
  const rFront = 52;
  const rBack = 74;
  const rRing = 28;
  const rad = (deg) => ((deg - 90) * Math.PI) / 180;

  // Offset eclipsed back bonds slightly by 7 deg so they remain visible behind front bonds
  const mod120 = ((angle % 120) + 120) % 120;
  const visualOffset = mod120 < 8 ? 7 : mod120 > 112 ? -7 : 0;
  const backDeg = angle + visualOffset;

  const clash = angle <= 25 || angle >= 335;
  const svg = svgEl("svg", {
    class: "lab-svg",
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    role: "img",
    "aria-label": `Bután Newman projekció ${angle} fokos szögnél`
  });

  // Back bonds first
  const backGroups = [
    { off: 0, label: "CH3", isMe: true },
    { off: 120, label: "H", isMe: false },
    { off: 240, label: "H", isMe: false }
  ];
  for (const g of backGroups) {
    const a = rad(backDeg + g.off);
    const x1 = cx + rRing * Math.cos(a);
    const y1 = cy + rRing * Math.sin(a);
    const x2 = cx + rBack * Math.cos(a);
    const y2 = cy + rBack * Math.sin(a);
    const lx = cx + (rBack + 18) * Math.cos(a);
    const ly = cy + (rBack + 18) * Math.sin(a);
    svg.append(
      svgEl("line", {
        x1: x1.toFixed(1),
        y1: y1.toFixed(1),
        x2: x2.toFixed(1),
        y2: y2.toFixed(1),
        stroke: g.isMe ? "#1D4ED8" : "#64748B",
        "stroke-width": g.isMe ? 3 : 2,
        "stroke-linecap": "round"
      }),
      svgEl(
        "text",
        {
          x: lx.toFixed(1),
          y: (ly + 4).toFixed(1),
          "text-anchor": "middle",
          "font-family": "IBM Plex Mono, monospace",
          "font-size": g.isMe ? 13 : 12,
          "font-weight": g.isMe ? "600" : "400",
          fill: g.isMe ? "#1E3A8A" : "#475569"
        },
        g.label
      )
    );
  }

  // Steric clash arc near 0 deg
  if (clash) {
    svg.append(
      svgEl("path", {
        d: `M ${cx - 18} ${cy - rRing - 24} Q ${cx} ${cy - rRing - 36} ${cx + 18} ${cy - rRing - 24}`,
        fill: "none",
        stroke: "#EA580C",
        "stroke-width": 2.2,
        "stroke-dasharray": "4 3"
      })
    );
  }

  // Back carbon circle
  svg.append(
    svgEl("circle", {
      cx,
      cy,
      r: rRing,
      fill: "#FFFFFF",
      stroke: "#0F172A",
      "stroke-width": 2.2
    })
  );

  // Front carbon bonds
  const frontGroups = [
    { deg: 0, label: "CH3", isMe: true },
    { deg: 120, label: "H", isMe: false },
    { deg: 240, label: "H", isMe: false }
  ];
  for (const g of frontGroups) {
    const a = rad(g.deg);
    const x2 = cx + rFront * Math.cos(a);
    const y2 = cy + rFront * Math.sin(a);
    const lx = cx + (rFront + 16) * Math.cos(a);
    const ly = cy + (rFront + 16) * Math.sin(a);
    svg.append(
      svgEl("line", {
        x1: cx,
        y1: cy,
        x2: x2.toFixed(1),
        y2: y2.toFixed(1),
        stroke: g.isMe ? "#0D6E6E" : "#0F172A",
        "stroke-width": g.isMe ? 3.2 : 2,
        "stroke-linecap": "round"
      }),
      svgEl(
        "text",
        {
          x: lx.toFixed(1),
          y: (ly + 4).toFixed(1),
          "text-anchor": "middle",
          "font-family": "IBM Plex Mono, monospace",
          "font-size": g.isMe ? 13 : 12,
          "font-weight": g.isMe ? "600" : "400",
          fill: g.isMe ? "#084C4C" : "#0F172A"
        },
        g.label
      )
    );
  }

  svg.append(svgEl("circle", { cx, cy, r: 4, fill: "#0F172A" }));
  return svg;
}

/* ========================================================= Floating Hero Specimen */
export function mountHeroSpecimen(container, onOpenLab) {
  if (!container) return;
  const stage = container.querySelector("#specimen-stage");
  const caption = container.querySelector("#specimen-caption");
  const openBtn = container.querySelector("#specimen-open-lab");
  const tabs = [...container.querySelectorAll("[data-spec]")];

  let activeMode = "smiles";
  let angle = 60;
  let activePeak = 0;

  function renderSpecimen() {
    if (!stage) return;
    stage.innerHTML = "";
    tabs.forEach((b) => {
      const on = b.dataset.spec === activeMode;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });

    if (activeMode === "smiles") {
      const mol = LABS_DATA.smilesLibrary[0];
      const svg = buildSmilesSvg(mol, { highlightGroups: true, width: 320, height: 148 });
      stage.append(svg);
      if (caption) caption.textContent = `${mol.smiles} · ${mol.nameHu}`;
      if (openBtn) openBtn.dataset.targetLab = "smiles";
    } else if (activeMode === "newman") {
      const newman = drawNewmanSvg(angle, 190, 134);
      newman.setAttribute("class", "specimen-svg");
      const sliderRow = el("div", { className: "specimen-slider-row" }, [
        el("label", { for: "hero-newman-range", textContent: `${angle}°` }),
        el("input", {
          id: "hero-newman-range",
          className: "lab-range",
          type: "range",
          min: 0,
          max: 360,
          step: 15,
          value: angle,
          "aria-label": "Bután diéderes szög forgatása",
          onInput: (e) => {
            angle = Number(e.target.value);
            renderSpecimen();
          }
        }),
        el("span", { textContent: `${butaneEnergyAt(angle).toFixed(1)} kJ/mol` })
      ]);
      stage.append(newman, sliderRow);
      if (caption) {
        const nearest = LABS_DATA.conformerLab.butaneCurve.reduce((a, b) =>
          Math.abs(b.angle - angle) < Math.abs(a.angle - angle) ? b : a
        );
        caption.textContent = `${nearest.nameHu} · E = ${butaneEnergyAt(angle).toFixed(1)} kJ/mol`;
      }
      if (openBtn) openBtn.dataset.targetLab = "conformer";
    } else {
      const puz = LABS_DATA.spectroPuzzles[0];
      const svg = buildNmrSvg(puz.peaks1H, activePeak, (idx) => {
        activePeak = idx;
        renderSpecimen();
      }, 320, 146);
      svg.setAttribute("class", "specimen-svg");
      stage.append(svg);
      const pk = puz.peaks1H[activePeak];
      if (caption) caption.textContent = `δ ${pk.ppm.toFixed(2)} ppm (${pk.integral}, ${pk.mult}) · ${pk.assign}`;
      if (openBtn) openBtn.dataset.targetLab = "spectro";
    }
  }

  tabs.forEach((b) => {
    b.addEventListener("click", () => {
      activeMode = b.dataset.spec;
      renderSpecimen();
    });
  });

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      onOpenLab?.(openBtn.dataset.targetLab || "smiles");
    });
  }

  renderSpecimen();
}

/* ========================================================= Helper: SMILES SVG */
function buildSmilesSvg(mol, { highlightGroups = true, selectedNode = -1, onSelectNode = null, width = 340, height = 152 } = {}) {
  const svg = svgEl("svg", {
    class: "lab-svg",
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    role: "img",
    "aria-label": `${mol.nameHu} vázszerkezeti ábrája`
  });

  const nodes = mol.svgNodes || [];
  const bonds = mol.svgBonds || [];

  // Bonds
  for (const [i, j, order] of bonds) {
    const a = nodes[i];
    const b = nodes[j];
    if (!a || !b) continue;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const isHet = /[NOS]|C≡N/.test(a.label) || /[NOS]|C≡N/.test(b.label);
    const strokeCol = highlightGroups && isHet ? "#0D6E6E" : "#0F172A";

    const offsets = order === 2 ? [-2.6, 2.6] : order === 3 ? [-4, 0, 4] : [0];
    for (const off of offsets) {
      svg.append(
        svgEl("line", {
          x1: (a.x + nx * off).toFixed(1),
          y1: (a.y + ny * off).toFixed(1),
          x2: (b.x + nx * off).toFixed(1),
          y2: (b.y + ny * off).toFixed(1),
          stroke: order > 1 && highlightGroups ? "#1D4ED8" : strokeCol,
          "stroke-width": order > 1 ? 2.1 : 2.5,
          "stroke-linecap": "round"
        })
      );
    }
  }

  // Nodes
  nodes.forEach((nd, idx) => {
    const het = /NH2|OH|^O$|^N$|C≡N|CH3O/.test(nd.label);
    const arom = /^Ar/.test(nd.label);
    const active = idx === selectedNode;

    let fill = "#FFFFFF";
    let stroke = "#475569";
    let textFill = "#0F172A";
    if (highlightGroups && het) {
      fill = nd.label === "O" || nd.label === "C≡N" ? "#EAF0FF" : "#E6F4F4";
      stroke = nd.label === "O" || nd.label === "C≡N" ? "#1D4ED8" : "#0D6E6E";
      textFill = nd.label === "O" || nd.label === "C≡N" ? "#1E3A8A" : "#084C4C";
    } else if (highlightGroups && arom) {
      fill = "#EAF0FF";
      stroke = "#1D4ED8";
      textFill = "#1E3A8A";
    }
    if (active) {
      stroke = "#0F172A";
    }

    const r = nd.label.length >= 5 ? 22 : nd.label.length >= 3 ? 17 : 14;
    const g = svgEl("g", {
      style: onSelectNode ? "cursor:pointer" : "",
      tabindex: onSelectNode ? "0" : undefined,
      role: onSelectNode ? "button" : undefined,
      "aria-label": `${nd.label} atomcsoport`
    });
    g.append(
      svgEl("circle", {
        cx: nd.x,
        cy: nd.y,
        r,
        fill,
        stroke,
        "stroke-width": active ? 2.8 : 1.6
      }),
      svgEl(
        "text",
        {
          x: nd.x,
          y: nd.y + 4,
          "text-anchor": "middle",
          "font-family": "IBM Plex Mono, monospace",
          "font-size": nd.label.length >= 5 ? 10 : 12,
          "font-weight": "600",
          fill: textFill
        },
        nd.label
      )
    );
    if (onSelectNode) {
      g.addEventListener("click", () => onSelectNode(idx));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectNode(idx);
        }
      });
    }
    svg.append(g);
  });

  return svg;
}

/* ========================================================= Helper: 1H-NMR SVG */
function buildNmrSvg(peaks, selectedIdx, onSelectPeak, width = 540, height = 190) {
  const padL = 24;
  const padR = 20;
  const baseY = height - 34;
  const maxPpm = 10.5;
  const xAt = (ppm) => padL + ((maxPpm - ppm) / maxPpm) * (width - padL - padR);

  const svg = svgEl("svg", {
    class: "lab-svg",
    viewBox: `0 0 ${width} ${height}`,
    width,
    height,
    role: "img",
    "aria-label": "Interaktív proton-NMR spektrum (ppm skála jobbról balra)"
  });

  // Axis baseline
  svg.append(svgEl("line", { x1: padL, y1: baseY, x2: width - padR, y2: baseY, stroke: "#475569", "stroke-width": 1.6 }));

  for (let ppm = 0; ppm <= 10; ppm++) {
    const x = xAt(ppm);
    svg.append(
      svgEl("line", { x1: x.toFixed(1), y1: baseY, x2: x.toFixed(1), y2: baseY + 6, stroke: "#475569", "stroke-width": 1.4 }),
      svgEl(
        "text",
        {
          x: x.toFixed(1),
          y: baseY + 20,
          "text-anchor": "middle",
          "font-family": "IBM Plex Mono, monospace",
          "font-size": 11,
          fill: "#475569"
        },
        String(ppm)
      )
    );
  }
  svg.append(
    svgEl(
      "text",
      {
        x: width - padR,
        y: height - 3,
        "text-anchor": "end",
        "font-family": "IBM Plex Mono, monospace",
        "font-size": 11,
        fill: "#475569"
      },
      "δ (ppm) · TMS = 0"
    )
  );

  // Peaks
  peaks.forEach((pk, idx) => {
    const cx = xAt(pk.ppm);
    const maxH = Math.max(...pk.heights, 1);
    const n = pk.heights.length;
    const step = n > 4 ? 4 : 5;
    const isSel = idx === selectedIdx;
    const col = isSel ? "#1D4ED8" : "#0D6E6E";
    const scaleH = height < 165 ? 74 : 108;

    const g = svgEl("g", {
      style: "cursor:pointer",
      tabindex: "0",
      role: "button",
      "aria-label": `NMR csúcs ${pk.ppm} ppm, ${pk.integral}, ${pk.mult}`
    });

    // Click hit region
    g.append(
      svgEl("rect", {
        x: (cx - 22).toFixed(1),
        y: 12,
        width: 44,
        height: baseY - 10,
        fill: isSel ? "rgba(29, 78, 216, 0.08)" : "transparent",
        rx: 6
      })
    );

    pk.heights.forEach((h, k) => {
      const px = cx + (k - (n - 1) / 2) * step;
      const ph = (h / maxH) * scaleH;
      g.append(
        svgEl("line", {
          x1: px.toFixed(1),
          y1: baseY,
          x2: px.toFixed(1),
          y2: (baseY - ph).toFixed(1),
          stroke: col,
          "stroke-width": isSel ? 2.6 : 2,
          "stroke-linecap": "round"
        })
      );
    });

    g.append(
      svgEl(
        "text",
        {
          x: cx.toFixed(1),
          y: Math.max(18, baseY - scaleH - 8).toFixed(1),
          "text-anchor": "middle",
          "font-family": "IBM Plex Mono, monospace",
          "font-size": 11,
          "font-weight": "600",
          fill: isSel ? "#1E3A8A" : "#084C4C"
        },
        `${pk.integral} (${pk.mult})`
      )
    );

    g.addEventListener("click", () => onSelectPeak(idx));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelectPeak(idx);
      }
    });
    svg.append(g);
  });

  return svg;
}

/* ========================================================= LAB 1: SMILES */
function renderSmilesLab(container) {
  let idx = 0;
  let highlight = true;
  let selNode = -1;
  let guessFeedback = "";

  const shortLabels = {
    alanin: "Alanin",
    "3-metilhexan": "3-Metilhexán",
    izobutansav: "Izobutánsav",
    "etil-acetat": "Etil-acetát",
    acetamid: "Acetamid",
    cianoanizol: "3-Cianoanizol",
    ciklobutilnonan: "4-Ciklobutilnonán",
    kuban: "Kubán"
  };

  function draw() {
    const mol = LABS_DATA.smilesLibrary[idx];
    container.innerHTML = "";

    const pills = el("div", { className: "lab-tabs", role: "tablist", "aria-label": "SMILES példák" },
      LABS_DATA.smilesLibrary.map((m, i) =>
        el("button", {
          type: "button",
          className: `lab-pill${i === idx ? " is-active" : ""}`,
          textContent: shortLabels[m.id] || m.id,
          onClick: () => {
            idx = i;
            selNode = -1;
            guessFeedback = "";
            draw();
          }
        })
      )
    );

    const svgWrap = el("div", { className: "svg-stage" }, [
      buildSmilesSvg(mol, {
        highlightGroups: highlight,
        selectedNode: selNode,
        onSelectNode: (n) => {
          selNode = n;
          draw();
        },
        width: 340,
        height: 152
      }),
      el("div", { className: "lab-stat-line" }, [
        el("span", { textContent: `SMILES: ${mol.smiles}` }),
        el("span", { textContent: `Képlet: ${mol.formula}` }),
        el("span", { textContent: `DBE = ${mol.dbe}` })
      ])
    ]);

    const toggleRow = el("div", { className: "lab-tabs" }, [
      el("button", {
        type: "button",
        className: `lab-pill${highlight ? " is-active is-cobalt" : ""}`,
        textContent: highlight ? "Kiemelés: be" : "Kiemelés: ki",
        onClick: () => {
          highlight = !highlight;
          draw();
        }
      }),
      ...mol.groups.map((g) => el("span", { className: "status-badge is-cobalt", textContent: g }))
    ]);

    const nodeHint = selNode >= 0 && mol.svgNodes[selNode]
      ? el("p", {
          className: "lab-note",
          textContent: `Kiválasztott egység: ${mol.svgNodes[selNode].label} (alternatív SMILES: ${mol.altSmiles.join(" · ")})`
        })
      : el("p", {
          className: "lab-note",
          textContent: `Alternatív érvényes SMILES alakok: ${mol.altSmiles.join(" · ")}`
        });

    const list = el(
      "ul",
      { className: "lab-info-list" },
      mol.breakdown.map((s) => el("li", { textContent: s }))
    );

    const trap = el("p", { className: "qa-tip", textContent: mol.trap });

    // Interactive SMILES check input
    const inputEl = el("input", {
      type: "text",
      className: "lab-text-input",
      placeholder: `Írd be ${mol.nameHu} egy SMILES kódját...`,
      "aria-label": "SMILES önellenőrző bevitel"
    });
    const checkBtn = el("button", {
      type: "button",
      className: "btn-secondary btn-sm",
      textContent: "Ellenőrzés",
      onClick: () => {
        const val = inputEl.value.trim();
        const accepted = [mol.smiles, ...(mol.altSmiles || [])];
        if (!val) {
          guessFeedback = "Írj be egy SMILES láncot (pl. pontosan kis- és nagybetűkkel).";
        } else if (accepted.includes(val)) {
          guessFeedback = `Helyes! A "${val}" érvényes reprezentáció a ${mol.nameHu} molekulára.`;
        } else {
          guessFeedback = `Nem egyezik a kanonikus/ismert formával (${accepted.join(" vagy ")}). Ellenőrizd az elágazási zárójeleket!`;
        }
        draw();
      }
    });

    const checkSection = el("div", { className: "lab-input-row" }, [inputEl, checkBtn]);
    const feedbackEl = guessFeedback ? el("p", { className: "lab-note", textContent: guessFeedback }) : null;

    container.append(pills, svgWrap, toggleRow, nodeHint, list, trap, checkSection);
    if (feedbackEl) container.append(feedbackEl);
  }

  draw();
}

/* ========================================================= LAB 2: CONFORMER */
function renderConformerLab(container) {
  let mode = "butane";
  let angle = 60;
  let chairIdx = 0;
  let flipped = false;

  const shortChairLabels = {
    metil: "Metilciklohexán",
    tbu: "t-Butilciklohexán",
    "cisz-1-4": "cisz-1,4-szubszt.",
    "transz-1-4": "transz-1,4-szubszt."
  };

  function buildButaneCurveSvg(currentAngle) {
    const W = 380;
    const H = 180;
    const padL = 36;
    const padR = 16;
    const padT = 18;
    const padB = 30;
    const xAt = (deg) => padL + (deg / 360) * (W - padL - padR);
    const yAt = (e) => padT + ((23 - e) / 24) * (H - padT - padB);

    const svg = svgEl("svg", {
      class: "lab-svg",
      viewBox: `0 0 ${W} ${H}`,
      width: W,
      height: H,
      role: "img",
      "aria-label": "Bután potenciális energiagörbe 0 és 360 fok között"
    });

    // Horizontal grid
    for (const val of [0, 5, 10, 15, 20]) {
      const y = yAt(val);
      svg.append(
        svgEl("line", { x1: padL, y1: y.toFixed(1), x2: W - padR, y2: y.toFixed(1), stroke: "rgba(15,23,42,0.1)", "stroke-width": 1 }),
        svgEl("text", { x: padL - 6, y: (y + 4).toFixed(1), "text-anchor": "end", "font-family": "IBM Plex Mono, monospace", "font-size": 10, fill: "#475569" }, String(val))
      );
    }

    // Smooth curve points
    const pts = [];
    for (let d = 0; d <= 360; d += 5) {
      pts.push(`${xAt(d).toFixed(1)},${yAt(butaneEnergyAt(d)).toFixed(1)}`);
    }
    svg.append(
      svgEl("polyline", {
        points: pts.join(" "),
        fill: "none",
        stroke: "#0D6E6E",
        "stroke-width": 2.6,
        "stroke-linejoin": "round"
      })
    );

    // Key points + X labels
    for (const pt of LABS_DATA.conformerLab.butaneCurve) {
      const cx = xAt(pt.angle);
      const cy = yAt(pt.energy);
      svg.append(
        svgEl("circle", {
          cx: cx.toFixed(1),
          cy: cy.toFixed(1),
          r: 3.5,
          fill: pt.isStable ? "#0D6E6E" : "#9A3412"
        }),
        svgEl(
          "text",
          {
            x: cx.toFixed(1),
            y: H - 8,
            "text-anchor": "middle",
            "font-family": "IBM Plex Mono, monospace",
            "font-size": 10,
            fill: "#475569"
          },
          `${pt.angle}°`
        )
      );
    }

    // Current angle cursor
    const curE = butaneEnergyAt(currentAngle);
    const curX = xAt(currentAngle);
    const curY = yAt(curE);
    svg.append(
      svgEl("line", {
        x1: curX.toFixed(1),
        y1: padT,
        x2: curX.toFixed(1),
        y2: H - padB,
        stroke: "#1D4ED8",
        "stroke-width": 1.5,
        "stroke-dasharray": "4 3"
      }),
      svgEl("circle", {
        cx: curX.toFixed(1),
        cy: curY.toFixed(1),
        r: 6,
        fill: "#1D4ED8",
        stroke: "#FFFFFF",
        "stroke-width": 2
      })
    );
    return svg;
  }

  function buildChairSvg(preset, isFlipped) {
    const W = 380;
    const H = 205;
    const svg = svgEl("svg", {
      class: "lab-svg",
      viewBox: `0 0 ${W} ${H}`,
      width: W,
      height: H,
      role: "img",
      "aria-label": `${preset.nameHu} szék konformáció`
    });

    // Ring vertices: A = C1 right-up, C4 left-down; B = flipped
    const pts = isFlipped
      ? [
          [265, 132], // C1 (down-right)
          [215, 76],  // C2
          [145, 92],  // C3
          [100, 72],  // C4 (up-left)
          [150, 128], // C5
          [220, 112]  // C6
        ]
      : [
          [265, 72],  // C1 (up-right)
          [220, 112], // C2
          [150, 128], // C3
          [100, 132], // C4 (down-left)
          [145, 92],  // C5
          [215, 76]   // C6
        ];

    svg.append(
      svgEl("polygon", {
        points: pts.map((p) => p.join(",")).join(" "),
        fill: "#F8FAFC",
        stroke: "#0F172A",
        "stroke-width": 2.4,
        "stroke-linejoin": "round"
      })
    );

    const c1 = pts[0];
    const c4 = pts[3];
    const c1Axial = !isFlipped;
    const c4Up = preset.id === "cisz-1-4";

    // Draw substituent bonds on C1 and C4
    // In Chair A (!isFlipped): C1 axial is UP, C1 eq is DOWN-RIGHT; C4 axial is DOWN, C4 eq is UP-LEFT.
    // In Chair B (isFlipped): C1 axial is DOWN, C1 eq is UP-RIGHT; C4 axial is UP, C4 eq is DOWN-LEFT.
    const c1Pos = c1Axial ? [c1[0], c1[1] - 42] : [c1[0] + 44, c1[1] - 18];
    const c1HPos = c1Axial ? [c1[0] + 38, c1[1] + 18] : [c1[0], c1[1] + 42];
    const c1Clash = c1Axial && preset.c1 !== "H";

    svg.append(
      svgEl("line", {
        x1: c1[0],
        y1: c1[1],
        x2: c1Pos[0],
        y2: c1Pos[1],
        stroke: c1Clash ? "#EA580C" : "#0D6E6E",
        "stroke-width": 2.8,
        "stroke-linecap": "round"
      }),
      svgEl("line", {
        x1: c1[0],
        y1: c1[1],
        x2: c1HPos[0],
        y2: c1HPos[1],
        stroke: "#94A3B8",
        "stroke-width": 1.6,
        "stroke-linecap": "round"
      }),
      svgEl(
        "text",
        {
          x: c1Pos[0] + (c1Axial ? 0 : 8),
          y: c1Pos[1] - 6,
          "text-anchor": c1Axial ? "middle" : "start",
          "font-family": "IBM Plex Mono, monospace",
          "font-size": 12,
          "font-weight": "700",
          fill: c1Clash ? "#9A3412" : "#084C4C"
        },
        `${preset.c1} (${c1Axial ? "ax" : "eq"})`
      )
    );

    if (preset.c4 !== "H") {
      // If cisz-1-4: c1 is UP, so c4 is ALSO UP (therefore axial when flipped, eq when not flipped!)
      // If transz-1-4: c1 is UP, c4 is DOWN (axial when !flipped? Wait: C4 down is axial in Chair A! Let's check:
      // In Chair A (!isFlipped): C1 UP = axial; C4 DOWN = axial! So transz-1,4 in Chair A has BOTH axial, in Chair B BOTH equatorial!!
      const c4IsAxial = preset.id === "cisz-1-4" ? isFlipped : !isFlipped;
      const c4End = preset.id === "cisz-1-4"
        ? (isFlipped ? [c4[0], c4[1] - 42] : [c4[0] - 44, c4[1] - 18])
        : (!isFlipped ? [c4[0], c4[1] + 42] : [c4[0] - 44, c4[1] + 18]);
      const c4Clash = c4IsAxial;

      svg.append(
        svgEl("line", {
          x1: c4[0],
          y1: c4[1],
          x2: c4End[0],
          y2: c4End[1],
          stroke: c4Clash ? "#EA580C" : "#1D4ED8",
          "stroke-width": 2.8,
          "stroke-linecap": "round"
        }),
        svgEl(
          "text",
          {
            x: c4End[0] - (c4IsAxial ? 0 : 8),
            y: c4End[1] + (c4Up ? -6 : 16),
            "text-anchor": c4IsAxial ? "middle" : "end",
            "font-family": "IBM Plex Mono, monospace",
            "font-size": 12,
            "font-weight": "700",
            fill: c4Clash ? "#9A3412" : "#1E3A8A"
          },
          `${preset.c4.replace(" (transz)", "")} (${c4IsAxial ? "ax" : "eq"})`
        )
      );
    }

    // 1,3-diaxial clash lines on Chair A when C1 is axial
    if (c1Clash) {
      for (const pIdx of [2, 4]) {
        const vx = pts[pIdx][0];
        const vy = pts[pIdx][1];
        svg.append(
          svgEl("line", { x1: vx, y1: vy, x2: vx, y2: vy - 34, stroke: "#94A3B8", "stroke-width": 1.4 }),
          svgEl("line", { x1: c1Pos[0], y1: c1Pos[1] + 4, x2: vx, y2: vy - 34, stroke: "#EA580C", "stroke-width": 1.3, "stroke-dasharray": "3 3" }),
          svgEl("text", { x: vx, y: vy - 38, "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 11, fill: "#64748B" }, "H")
        );
      }
    }

    return svg;
  }

  function draw() {
    container.innerHTML = "";
    const modeTabs = el("div", { className: "lab-tabs" }, [
      el("button", {
        type: "button",
        className: `lab-pill${mode === "butane" ? " is-active" : ""}`,
        textContent: "Bután Newman",
        onClick: () => { mode = "butane"; draw(); }
      }),
      el("button", {
        type: "button",
        className: `lab-pill${mode === "chair" ? " is-active" : ""}`,
        textContent: "Ciklohexán szék",
        onClick: () => { mode = "chair"; draw(); }
      })
    ]);
    container.append(modeTabs);

    if (mode === "butane") {
      const energy = butaneEnergyAt(angle);
      const nearest = LABS_DATA.conformerLab.butaneCurve.reduce((a, b) =>
        Math.abs(b.angle - angle) < Math.abs(a.angle - angle) ? b : a
      );

      const angleBtns = el("div", { className: "lab-tabs" },
        [0, 60, 120, 180, 240, 300].map((deg) =>
          el("button", {
            type: "button",
            className: `lab-pill${angle === deg ? " is-active is-cobalt" : ""}`,
            textContent: `${deg}°`,
            onClick: () => { angle = deg; draw(); }
          })
        )
      );

      const sliderRow = el("div", { className: "lab-range-row" }, [
        el("label", { for: "butane-angle-slider", className: "lab-readout", textContent: `Diéderes szög: ${angle}°` }),
        el("input", {
          id: "butane-angle-slider",
          className: "lab-range",
          type: "range",
          min: 0,
          max: 360,
          step: 5,
          value: angle,
          "aria-label": "Bután C2–C3 torziós szög",
          onInput: (e) => { angle = Number(e.target.value); draw(); }
        }),
        el("span", { className: "lab-readout", textContent: `${energy.toFixed(1)} kJ/mol` })
      ]);

      const visuals = el("div", { className: "svg-stage lab-grid-2" }, [
        drawNewmanSvg(angle, 220, 210),
        buildButaneCurveSvg(angle)
      ]);

      const badges = el("div", { className: "lab-check-grid" }, [
        el("span", { className: `status-badge ${nearest.isStable ? "is-ok" : "is-trap"}`, textContent: nearest.nameHu }),
        el("span", { className: "status-badge is-cobalt", textContent: nearest.type })
      ]);

      container.append(
        angleBtns,
        sliderRow,
        visuals,
        badges,
        el("p", { className: "lab-note", textContent: nearest.note }),
        el("p", { className: "lab-note", textContent: `Sztereokémiai viszony: ${nearest.stereoRelation}` })
      );
    } else {
      const preset = LABS_DATA.conformerLab.cyclohexanePresets[chairIdx];
      const pills = el("div", { className: "lab-tabs" },
        LABS_DATA.conformerLab.cyclohexanePresets.map((p, i) =>
          el("button", {
            type: "button",
            className: `lab-pill${i === chairIdx ? " is-active" : ""}`,
            textContent: shortChairLabels[p.id] || p.id,
            onClick: () => { chairIdx = i; flipped = false; draw(); }
          })
        )
      );

      const flipBtn = el("button", {
        type: "button",
        className: "btn-primary btn-sm",
        textContent: flipped ? "Vissza A székbe" : "Szék átfordítása",
        onClick: () => { flipped = !flipped; draw(); }
      });

      const stage = el("div", { className: "svg-stage" }, [
        buildChairSvg(preset, flipped),
        el("div", { className: "lab-stat-line" }, [
          el("span", { textContent: `Viszony: ${preset.relation}` }),
          el("span", { textContent: `ΔG = ${preset.deltaG}` }),
          el("span", { textContent: preset.eqRatio })
        ])
      ]);

      container.append(
        pills,
        el("div", { className: "lab-tabs" }, [flipBtn]),
        stage,
        el("p", { className: "lab-note", textContent: preset.why })
      );
    }
  }

  draw();
}

/* ========================================================= LAB 3: CIP R/S & Fischer */
function renderCipLab(container) {
  let molIdx = 0;
  let step = 1;
  let guess = null;

  const shortNames = {
    kloretanol: "1-Klóretanol",
    "l-alanin": "L-Alanin (Fischer)",
    "l-cisztein": "L-Cisztein (csapda)",
    "d-glukoz-c1": "β-D-Glükóz C1"
  };

  function buildCipSvg(mol, curStep) {
    const W = 380;
    const H = 220;
    const cx = 190;
    const cy = 110;
    const svg = svgEl("svg", {
      class: "lab-svg",
      viewBox: `0 0 ${W} ${H}`,
      width: W,
      height: H,
      role: "img",
      "aria-label": `${mol.nameHu} sztereokémiai ábra`
    });

    const isFischer = mol.id === "l-alanin" || mol.id === "l-cisztein";
    if (isFischer) {
      // Vertical line (away) + Horizontal wedges (toward viewer)
      svg.append(
        svgEl("line", { x1: cx, y1: 38, x2: cx, y2: 182, stroke: "#0F172A", "stroke-width": 2.4 }),
        svgEl("polygon", { points: `${cx},${cy - 2} ${cx - 66},${cy - 6} ${cx - 66},${cy + 4}`, fill: "#0D6E6E" }),
        svgEl("polygon", { points: `${cx},${cy - 2} ${cx + 66},${cy - 6} ${cx + 66},${cy + 4}`, fill: "#0D6E6E" }),
        svgEl("circle", { cx, cy, r: 4, fill: "#0F172A" })
      );
      const posMap = {
        Fent: [cx, 26, "middle"],
        Lent: [cx, 202, "middle"],
        Bal: [cx - 76, cy + 4, "end"],
        Jobb: [cx + 76, cy + 4, "start"]
      };
      for (const g of mol.groups) {
        const key = g.pos.split(" ")[0];
        const [tx, ty, anchor] = posMap[key] || [cx, cy, "middle"];
        svg.append(
          svgEl(
            "text",
            {
              x: tx,
              y: ty,
              "text-anchor": anchor,
              "font-family": "IBM Plex Mono, monospace",
              "font-size": 14,
              "font-weight": "700",
              fill: g.priority === 4 ? "#64748B" : "#0F172A"
            },
            g.label
          )
        );
        if (curStep >= 1) {
          const bx = anchor === "end" ? tx - 52 : anchor === "start" ? tx + 32 : tx + 38;
          const by = ty - 4;
          svg.append(
            svgEl("circle", { cx: bx, cy: by, r: 10, fill: g.priority === 4 ? "#E2E8F0" : "#1D4ED8" }),
            svgEl("text", { x: bx, y: by + 4, "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 11, "font-weight": "700", fill: g.priority === 4 ? "#0F172A" : "#FFFFFF" }, String(g.priority))
          );
        }
      }
      if (curStep >= 2) {
        // Curved arrow showing apparent 1 -> 2 -> 3 direction
        const cw = mol.id === "l-alanin";
        svg.append(
          svgEl("path", {
            d: cw ? `M ${cx - 42} ${cy - 22} A 50 50 0 0 1 ${cx + 38} ${cy + 28}` : `M ${cx - 42} ${cy + 24} A 50 50 0 0 0 ${cx + 38} ${cy - 26}`,
            fill: "none",
            stroke: "#1D4ED8",
            "stroke-width": 2.4,
            "stroke-dasharray": "5 3"
          }),
          svgEl(
            "text",
            { x: W - 14, y: 24, "text-anchor": "end", "font-family": "IBM Plex Sans, sans-serif", "font-size": 12, "font-weight": "600", fill: "#1E3A8A" },
            cw ? "1→2→3 óramutatóval egyező (H elöl → S!)" : "1→2→3 ellentétes (H elöl → R!)"
          )
        );
      }
    } else {
      // Tetrahedral perspective drawing (H at back dashed)
      const coords = [
        [cx + 68, cy + 28, "start"],  // 1
        [cx - 68, cy + 28, "end"],    // 2
        [cx, cy - 68, "middle"],      // 3
        [cx + 34, cy - 42, "start"]   // 4 (dashed)
      ];
      svg.append(
        svgEl("line", { x1: cx, y1: cy, x2: coords[2][0], y2: coords[2][1] + 12, stroke: "#0F172A", "stroke-width": 2.4 }),
        svgEl("line", { x1: cx, y1: cy, x2: coords[1][0] + 10, y2: coords[1][1] - 4, stroke: "#0F172A", "stroke-width": 2.4 }),
        svgEl("polygon", { points: `${cx},${cy} ${coords[0][0] - 8},${coords[0][1] - 10} ${coords[0][0] - 14},${coords[0][1] + 2}`, fill: "#0D6E6E" }),
        svgEl("line", { x1: cx, y1: cy, x2: coords[3][0], y2: coords[3][1] + 6, stroke: "#64748B", "stroke-width": 2.2, "stroke-dasharray": "4 4" }),
        svgEl("circle", { cx, cy, r: 4, fill: "#0F172A" })
      );

      mol.groups.forEach((g, i) => {
        const [tx, ty, anchor] = coords[i];
        svg.append(
          svgEl(
            "text",
            {
              x: tx,
              y: ty,
              "text-anchor": anchor,
              "font-family": "IBM Plex Mono, monospace",
              "font-size": 14,
              "font-weight": "700",
              fill: g.priority === 4 ? "#64748B" : "#0F172A"
            },
            g.label
          )
        );
        if (curStep >= 1) {
          const bx = anchor === "end" ? tx - 46 : anchor === "start" ? tx + 44 : tx + 34;
          const by = ty - 4;
          svg.append(
            svgEl("circle", { cx: bx, cy: by, r: 10, fill: g.priority === 4 ? "#E2E8F0" : "#1D4ED8" }),
            svgEl("text", { x: bx, y: by + 4, "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 11, "font-weight": "700", fill: g.priority === 4 ? "#0F172A" : "#FFFFFF" }, String(g.priority))
          );
        }
      });

      if (curStep >= 2) {
        const isR = mol.config === "R";
        svg.append(
          svgEl("path", {
            d: isR ? `M ${cx + 28} ${cy + 46} A 54 54 0 0 1 ${cx - 38} ${cy - 22}` : `M ${cx + 42} ${cy + 14} A 48 48 0 0 0 ${cx - 42} ${cy + 14}`,
            fill: "none",
            stroke: "#1D4ED8",
            "stroke-width": 2.4,
            "stroke-dasharray": "5 3"
          })
        );
      }
    }

    if (curStep >= 3) {
      svg.append(
        svgEl("rect", { x: 12, y: 12, width: 66, height: 28, rx: 6, fill: "#E6F4F4", stroke: "#0D6E6E" }),
        svgEl("text", { x: 45, y: 31, "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 15, "font-weight": "700", fill: "#084C4C" }, `(${mol.config})`)
      );
    }
    return svg;
  }

  function draw() {
    const mol = LABS_DATA.cipMolecules[molIdx];
    container.innerHTML = "";

    const pills = el("div", { className: "lab-tabs" },
      LABS_DATA.cipMolecules.map((m, i) =>
        el("button", {
          type: "button",
          className: `lab-pill${i === molIdx ? " is-active" : ""}`,
          textContent: shortNames[m.id] || m.id,
          onClick: () => { molIdx = i; step = 1; guess = null; draw(); }
        })
      )
    );

    const stepTabs = el("div", { className: "lab-tabs" },
      [
        "1. Csoportok",
        "2. Z-prioritás",
        "3. Forgásirány",
        "4. Végső R/S"
      ].map((lbl, s) =>
        el("button", {
          type: "button",
          className: `lab-pill${step === s ? " is-active is-cobalt" : ""}`,
          textContent: lbl,
          onClick: () => { step = s; draw(); }
        })
      )
    );

    const stage = el("div", { className: "svg-stage" }, [
      buildCipSvg(mol, step),
      el("div", { className: "lab-stat-line" }, [
        el("span", { textContent: `H helyzete: ${mol.hLocation}` }),
        el("span", { textContent: `Forrás: ${mol.sourceRef}` })
      ])
    ]);

    const prioList = el("ul", { className: "lab-info-list" },
      mol.groups.map((g) =>
        el("li", { textContent: step >= 1 ? `${g.priority}. ${g.label}: ${g.zDesc}` : `${g.pos}: ${g.label}` })
      )
    );

    const quizRow = el("div", { className: "lab-tabs" }, [
      el("button", {
        type: "button",
        className: `btn-secondary btn-sm`,
        textContent: "Tipp: (R)",
        onClick: () => { guess = "R"; step = 3; draw(); }
      }),
      el("button", {
        type: "button",
        className: `btn-secondary btn-sm`,
        textContent: "Tipp: (S)",
        onClick: () => { guess = "S"; step = 3; draw(); }
      })
    ]);

    container.append(pills, stepTabs, stage, prioList, quizRow);

    if (guess) {
      const ok = guess === mol.config;
      container.append(
        el("p", {
          className: `quiz-why ${ok ? "is-correct" : "is-wrong"}`,
          textContent: ok ? `Helyes! Konfiguráció: (${mol.config}). ${mol.explanation}` : `Nem (${guess}), hanem (${mol.config}). ${mol.explanation}`
        })
      );
    } else if (step >= 2) {
      container.append(el("p", { className: "lab-note", textContent: step === 3 ? mol.explanation : `Irány: ${mol.rotationDir}` }));
    }
  }

  draw();
}

/* ========================================================= LAB 4: HUCKEL & FROST */
function renderHuckelLab(container) {
  let ringIdx = 0;
  let hetTab = "piridin";

  const shortRingLabels = {
    benzol: "Benzol (6π)",
    ciklobutadien: "Ciklobutadién (4π)",
    ciklopentadienid: "Cp⁻ anion (6π)",
    tropilium: "Tropilium⁺ (6π)",
    cot: "COT (8π)",
    piridin: "Piridin (6π)",
    pirrol: "Pirrol (6π)",
    imidazol: "Imidazol (6π)"
  };

  function buildFrostSvg(ring) {
    const W = 400;
    const H = 216;
    const cx = 104;
    const cy = 108;
    const R = 74;
    const n = ring.vertices;

    const svg = svgEl("svg", {
      class: "lab-svg",
      viewBox: `0 0 ${W} ${H}`,
      width: W,
      height: H,
      role: "img",
      "aria-label": `${ring.nameHu} Frost-kör és molekulapálya energiaszintek`
    });

    // Circle + E = alpha nonbonding line
    svg.append(
      svgEl("circle", { cx, cy, r: R, fill: "#F8FAFC", stroke: "#CBD5E1", "stroke-width": 1.5 }),
      svgEl("line", { x1: 16, y1: cy, x2: W - 16, y2: cy, stroke: "#64748B", "stroke-width": 1.4, "stroke-dasharray": "4 4" }),
      svgEl("text", { x: W - 18, y: cy - 6, "text-anchor": "end", "font-family": "IBM Plex Mono, monospace", "font-size": 11, fill: "#475569" }, "E = α (nemkötő)")
    );

    // Inscribed polygon with vertex strictly DOWN (angle = +PI/2)
    const verts = [];
    for (let k = 0; k < n; k++) {
      const th = Math.PI / 2 + (2 * Math.PI * k) / n;
      verts.push([cx + R * Math.cos(th), cy + R * Math.sin(th)]);
    }

    svg.append(
      svgEl("polygon", {
        points: verts.map((v) => `${v[0].toFixed(1)},${v[1].toFixed(1)}`).join(" "),
        fill: "rgba(13, 110, 110, 0.08)",
        stroke: "#0D6E6E",
        "stroke-width": 2.2,
        "stroke-linejoin": "round"
      })
    );

    // Group energy levels by rounded y (descending y = ascending energy, bottom-up!)
    const sorted = [...verts].sort((a, b) => b[1] - a[1]);
    const levels = [];
    for (const v of sorted) {
      const existing = levels.find((l) => Math.abs(l.y - v[1]) < 4);
      if (existing) existing.count++;
      else levels.push({ y: v[1], count: 1 });
    }

    // Assign electrons via Aufbau + Hund
    let remaining = ring.piElectrons;
    const filled = levels.map((lv) => {
      const slots = Array(lv.count).fill(0);
      for (let i = 0; i < slots.length && remaining > 0; i++) {
        slots[i]++;
        remaining--;
      }
      for (let i = 0; i < slots.length && remaining > 0; i++) {
        slots[i]++;
        remaining--;
      }
      return { y: lv.y, slots };
    });

    // Draw level rungs on right side
    const rx = 250;
    for (const lv of filled) {
      const m = lv.slots.length;
      const rungW = 34;
      const gap = 16;
      const startX = m === 1 ? rx - rungW / 2 : rx - rungW - gap / 2;
      lv.slots.forEach((cnt, j) => {
        const x1 = startX + j * (rungW + gap);
        const x2 = x1 + rungW;
        const isBonding = lv.y > cy + 3;
        const isNon = Math.abs(lv.y - cy) <= 3;
        svg.append(
          svgEl("line", {
            x1,
            y1: lv.y.toFixed(1),
            x2,
            y2: lv.y.toFixed(1),
            stroke: isBonding ? "#0D6E6E" : isNon ? "#9A3412" : "#64748B",
            "stroke-width": 2.4,
            "stroke-linecap": "round"
          })
        );
        const mx = (x1 + x2) / 2;
        if (cnt >= 1) {
          svg.append(
            svgEl("text", { x: mx - (cnt === 2 ? 6 : 0), y: (lv.y - 4).toFixed(1), "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 14, "font-weight": "700", fill: isNon ? "#9A3412" : "#1D4ED8" }, "↑")
          );
        }
        if (cnt === 2) {
          svg.append(
            svgEl("text", { x: mx + 6, y: (lv.y - 4).toFixed(1), "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 14, "font-weight": "700", fill: "#1D4ED8" }, "↓")
          );
        }
      });
    }

    svg.append(
      svgEl("text", { x: 16, y: 20, "font-family": "IBM Plex Sans, sans-serif", "font-size": 11, fill: "#475569" }, "Lazító MO (E > α)"),
      svgEl("text", { x: 16, y: H - 10, "font-family": "IBM Plex Sans, sans-serif", "font-size": 11, "font-weight": "600", fill: "#084C4C" }, "Kötő MO (E < α)")
    );
    return svg;
  }

  function buildHeteroComparison(kind) {
    const map = {
      piridin: {
        title: "Piridin: erősebb bázis (pKa(BH⁺) ≈ 5,2)",
        desc: "A nitrogén 1 elektront ad a 6π aromás szextettbe (p_z pálya), így a nemkötő elektronpárja kifelé mutató sp² hibridpályán ül → könnyen köt protont az aromaticitás sértése nélkül."
      },
      pirrol: {
        title: "Pirrol: rendkívül gyenge bázis (pKa(BH⁺) ≈ −3,8)",
        desc: "A nitrogén kénytelen BEADNI a 2 nemkötő elektronját a gyűrű 6π szextettjébe! Protonálódáskor az aromás rendszer azonnal összeomlana."
      },
      imidazol: {
        title: "Imidazol: kettős nitrogén (pKa(BH⁺) ≈ 7,0)",
        desc: "Az egyik N pirrol-típusú (NH, 2 e⁻ a gyűrűben), a másik piridin-típusú (=N–, szabad sp² pár) → csak ez utóbbi protonálódik, stabilizálva az aromás kationt."
      }
    };
    const info = map[kind];
    return el("div", { className: "lab-note" }, [
      el("strong", { textContent: info.title + " · " }),
      document.createTextNode(info.desc)
    ]);
  }

  function draw() {
    const ring = LABS_DATA.huckelRings[ringIdx];
    container.innerHTML = "";

    const pills = el("div", { className: "lab-tabs" },
      LABS_DATA.huckelRings.map((r, i) =>
        el("button", {
          type: "button",
          className: `lab-pill${i === ringIdx ? " is-active" : ""}`,
          textContent: shortRingLabels[r.id] || r.nameHu,
          onClick: () => { ringIdx = i; draw(); }
        })
      )
    );

    const isArom = ring.classification.startsWith("Aromás");
    const checks = el("div", { className: "lab-check-grid" }, [
      el("span", { className: `status-badge ${ring.cyclicConjugated ? "is-ok" : "is-trap"}`, textContent: "Gyűrűs & konjugált" }),
      el("span", { className: `status-badge ${ring.planar ? "is-ok" : "is-trap"}`, textContent: ring.planar ? "Planáris (sík)" : "Nem planáris" }),
      el("span", { className: `status-badge ${isArom ? "is-ok" : "is-trap"}`, textContent: `${ring.piElectrons} π-e⁻ · ${ring.rule}` }),
      el("span", { className: `status-badge is-cobalt`, textContent: ring.classification })
    ]);

    const stage = el("div", { className: "svg-stage" }, [
      buildFrostSvg(ring),
      el("div", { className: "lab-stat-line" }, [
        el("span", { textContent: `${ring.nameHu} (${ring.formula})` }),
        el("span", { textContent: ring.planar ? "Valódi Frost-kör" : "Torzult kád szerkezet" })
      ])
    ]);

    const heteroSwitcher = el("div", { className: "lab-tabs" },
      [["piridin", "Piridin (bázisos)"], ["pirrol", "Pirrol (nem bázisos)"], ["imidazol", "Imidazol (amfoter)"]].map(([k, lbl]) =>
        el("button", {
          type: "button",
          className: `lab-pill${hetTab === k ? " is-active is-cobalt" : ""}`,
          textContent: lbl,
          onClick: () => { hetTab = k; draw(); }
        })
      )
    );

    container.append(
      pills,
      checks,
      stage,
      el("p", { className: "lab-note", textContent: ring.pKaOrNote }),
      el("div", { style: "margin-top:14px;padding-top:12px;border-top:1px solid var(--line)" }, [
        heteroSwitcher,
        buildHeteroComparison(hetTab)
      ])
    );
  }

  draw();
}

/* ========================================================= LAB 5: AMINO ACID pH & DNA/RNA */
function renderBioLab(container) {
  let subMode = "aa";
  let aaIdx = 0;
  let ph = 7.4;
  let seq = "ATGGCT";

  function netChargeAt(aa, curPh) {
    const qNh3 = 1 / (1 + Math.pow(10, curPh - aa.pKa2));
    const qCooh = -1 / (1 + Math.pow(10, aa.pKa1 - curPh));
    let qR = 0;
    if (aa.id === "asp" || aa.id === "cys") qR = -1 / (1 + Math.pow(10, aa.pKaR - curPh));
    if (aa.id === "lys") qR = 1 / (1 + Math.pow(10, curPh - aa.pKaR));
    return qNh3 + qCooh + qR;
  }

  function buildChargeCurveSvg(aa, curPh) {
    const W = 400;
    const H = 178;
    const padL = 38;
    const padR = 18;
    const padT = 16;
    const padB = 28;
    const xAt = (p) => padL + (p / 14) * (W - padL - padR);
    const yAt = (q) => padT + ((2.2 - q) / 4.4) * (H - padT - padB);

    const svg = svgEl("svg", {
      class: "lab-svg",
      viewBox: `0 0 ${W} ${H}`,
      width: W,
      height: H,
      role: "img",
      "aria-label": `${aa.nameHu} nettó töltés vs pH titrálási görbe`
    });

    // Grid lines (-2..+2)
    for (const q of [-2, -1, 0, 1, 2]) {
      const y = yAt(q);
      svg.append(
        svgEl("line", {
          x1: padL,
          y1: y.toFixed(1),
          x2: W - padR,
          y2: y.toFixed(1),
          stroke: q === 0 ? "#475569" : "rgba(15,23,42,0.1)",
          "stroke-width": q === 0 ? 1.5 : 1,
          "stroke-dasharray": q === 0 ? "4 3" : undefined
        }),
        svgEl("text", { x: padL - 6, y: (y + 4).toFixed(1), "text-anchor": "end", "font-family": "IBM Plex Mono, monospace", "font-size": 10, fill: "#475569" }, q > 0 ? `+${q}` : String(q))
      );
    }

    // pH labels
    for (const p of [0, 2, 4, 6, 7, 8, 10, 12, 14]) {
      svg.append(
        svgEl("text", { x: xAt(p).toFixed(1), y: H - 8, "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 10, fill: "#475569" }, String(p))
      );
    }

    // Titration curve
    const pts = [];
    for (let p = 0; p <= 14; p += 0.25) {
      pts.push(`${xAt(p).toFixed(1)},${yAt(netChargeAt(aa, p)).toFixed(1)}`);
    }
    svg.append(
      svgEl("polyline", { points: pts.join(" "), fill: "none", stroke: "#0D6E6E", "stroke-width": 2.6 })
    );

    // pI marker
    const piX = xAt(aa.pI);
    const piY = yAt(0);
    svg.append(
      svgEl("circle", { cx: piX.toFixed(1), cy: piY.toFixed(1), r: 5, fill: "#FFFFFF", stroke: "#0D6E6E", "stroke-width": 2.2 }),
      svgEl("text", { x: piX.toFixed(1), y: (piY - 9).toFixed(1), "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 10, "font-weight": "600", fill: "#084C4C" }, `pI=${aa.pI}`)
    );

    // Current pH cursor
    const curQ = netChargeAt(aa, curPh);
    const cx = xAt(curPh);
    const cy = yAt(curQ);
    svg.append(
      svgEl("line", { x1: cx.toFixed(1), y1: padT, x2: cx.toFixed(1), y2: H - padB, stroke: "#1D4ED8", "stroke-width": 1.5, "stroke-dasharray": "3 3" }),
      svgEl("circle", { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 5.5, fill: "#1D4ED8", stroke: "#FFFFFF", "stroke-width": 1.8 })
    );
    return svg;
  }

  function buildDnaSvg(template) {
    const W = 400;
    const H = 152;
    const svg = svgEl("svg", {
      class: "lab-svg",
      viewBox: `0 0 ${W} ${H}`,
      width: W,
      height: H,
      role: "img",
      "aria-label": "Komplementer DNS bázispárosodás hidrogénkötésekkel"
    });
    const comp = { A: "T", T: "A", G: "C", C: "G" };
    const n = template.length || 1;
    const startX = 48;
    const stepX = Math.min(44, (W - 96) / Math.max(n, 1));

    svg.append(
      svgEl("line", { x1: 24, y1: 36, x2: W - 24, y2: 36, stroke: "#0D6E6E", "stroke-width": 2 }),
      svgEl("line", { x1: 24, y1: 116, x2: W - 24, y2: 116, stroke: "#1D4ED8", "stroke-width": 2 }),
      svgEl("text", { x: 14, y: 40, "font-family": "IBM Plex Mono, monospace", "font-size": 11, fill: "#084C4C" }, "5'"),
      svgEl("text", { x: W - 14, y: 40, "text-anchor": "end", "font-family": "IBM Plex Mono, monospace", "font-size": 11, fill: "#084C4C" }, "3'"),
      svgEl("text", { x: 14, y: 120, "font-family": "IBM Plex Mono, monospace", "font-size": 11, fill: "#1E3A8A" }, "3'"),
      svgEl("text", { x: W - 14, y: 120, "text-anchor": "end", "font-family": "IBM Plex Mono, monospace", "font-size": 11, fill: "#1E3A8A" }, "5'")
    );

    [...template].forEach((b, i) => {
      const x = startX + i * stepX;
      const partner = comp[b];
      const hBonds = b === "G" || b === "C" ? 3 : 2;
      const offsets = hBonds === 3 ? [-5, 0, 5] : [-3, 3];
      for (const ox of offsets) {
        svg.append(svgEl("line", { x1: x + ox, y1: 54, x2: x + ox, y2: 98, stroke: hBonds === 3 ? "#1D4ED8" : "#64748B", "stroke-width": 1.6, "stroke-dasharray": "3 3" }));
      }
      svg.append(
        svgEl("rect", { x: x - 12, y: 24, width: 24, height: 24, rx: 5, fill: "#E6F4F4", stroke: "#0D6E6E" }),
        svgEl("text", { x, y: 40, "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 13, "font-weight": "700", fill: "#084C4C" }, b),
        svgEl("rect", { x: x - 12, y: 104, width: 24, height: 24, rx: 5, fill: "#EAF0FF", stroke: "#1D4ED8" }),
        svgEl("text", { x, y: 120, "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 13, "font-weight": "700", fill: "#1E3A8A" }, partner)
      );
    });
    return svg;
  }

  function draw() {
    container.innerHTML = "";
    const modeTabs = el("div", { className: "lab-tabs" }, [
      el("button", { type: "button", className: `lab-pill${subMode === "aa" ? " is-active" : ""}`, textContent: "Aminosav pH és pI", onClick: () => { subMode = "aa"; draw(); } }),
      el("button", { type: "button", className: `lab-pill${subMode === "dna" ? " is-active" : ""}`, textContent: "DNS és RNS építő", onClick: () => { subMode = "dna"; draw(); } })
    ]);
    container.append(modeTabs);

    if (subMode === "aa") {
      const aa = LABS_DATA.aminoAcids[aaIdx];
      const q = netChargeAt(aa, ph);
      const species = q > 1.3 ? "+2 (teljesen protonált)" : q > 0.45 ? "+1 (kation)" : q > -0.45 ? "0 (ikerion / zwitterion)" : q > -1.3 ? "−1 (anion)" : "−2 (dianion)";
      const mig = Math.abs(q) < 0.08 ? "Nem vándorol (pI pont)" : q > 0 ? "Katód (−) felé vándorol" : "Anód (+) felé vándorol";

      const pills = el("div", { className: "lab-tabs" },
        LABS_DATA.aminoAcids.map((a, i) =>
          el("button", {
            type: "button",
            className: `lab-pill${i === aaIdx ? " is-active" : ""}`,
            textContent: a.nameHu.split(" ")[0],
            onClick: () => { aaIdx = i; draw(); }
          })
        )
      );

      const presets = el("div", { className: "lab-tabs" }, [
        el("button", { type: "button", className: "lab-pill is-cobalt", textContent: "pH 1,0", onClick: () => { ph = 1.0; draw(); } }),
        el("button", { type: "button", className: "lab-pill is-cobalt", textContent: `pI (${aa.pI})`, onClick: () => { ph = aa.pI; draw(); } }),
        el("button", { type: "button", className: "lab-pill is-cobalt", textContent: "pH 7,4", onClick: () => { ph = 7.4; draw(); } }),
        el("button", { type: "button", className: "lab-pill is-cobalt", textContent: "pH 12,0", onClick: () => { ph = 12.0; draw(); } })
      ]);

      const sliderRow = el("div", { className: "lab-range-row" }, [
        el("label", { for: "aa-ph-slider", className: "lab-readout", textContent: `pH = ${ph.toFixed(1)}` }),
        el("input", {
          id: "aa-ph-slider",
          className: "lab-range",
          type: "range",
          min: 0,
          max: 14,
          step: 0.1,
          value: ph,
          "aria-label": "Közeg pH értéke",
          onInput: (e) => { ph = Number(e.target.value); draw(); }
        }),
        el("span", { className: "lab-readout", textContent: `Q = ${q >= 0 ? "+" : ""}${q.toFixed(2)}` })
      ]);

      const stage = el("div", { className: "svg-stage" }, [
        buildChargeCurveSvg(aa, ph),
        el("div", { className: "lab-stat-line" }, [
          el("span", { textContent: `Domináns alak: ${species}` }),
          el("span", { textContent: `Oldallánc: ${aa.sideChain}` }),
          el("span", { textContent: `Elektroforézis: ${mig}` })
        ])
      ]);

      container.append(pills, presets, sliderRow, stage, el("p", { className: "lab-note", textContent: aa.note }));
    } else {
      const compDna = { A: "T", T: "A", G: "C", C: "G" };
      const compRna = { A: "U", T: "A", G: "C", C: "G" };
      const dnaComp = [...seq].map((b) => compDna[b]).join("");
      const rnaComp = [...seq].map((b) => compRna[b]).join("");
      const gcCount = [...seq].filter((b) => b === "G" || b === "C").length;
      const gcPct = seq.length ? Math.round((gcCount / seq.length) * 100) : 0;

      const btns = el("div", { className: "lab-tabs" }, [
        ...["A", "T", "G", "C"].map((b) =>
          el("button", {
            type: "button",
            className: "lab-pill",
            textContent: `+${b}`,
            onClick: () => {
              if (seq.length < 9) { seq += b; draw(); }
            }
          })
        ),
        el("button", {
          type: "button",
          className: "btn-secondary btn-sm",
          textContent: "Vissza",
          onClick: () => {
            if (seq.length > 1) { seq = seq.slice(0, -1); draw(); }
          }
        }),
        el("button", {
          type: "button",
          className: "btn-secondary btn-sm",
          textContent: "Alap minta",
          onClick: () => { seq = "ATGGCT"; draw(); }
        })
      ]);

      const stage = el("div", { className: "svg-stage" }, [
        buildDnaSvg(seq),
        el("div", { className: "lab-stat-line" }, [
          el("span", { textContent: `DNS pár: 3'-${dnaComp}-5'` }),
          el("span", { textContent: `mRNS: 3'-${rnaComp}-5'` }),
          el("span", { textContent: `GC-tartalom: ${gcPct}%` })
        ])
      ]);

      const cmp = el("ul", { className: "lab-info-list" }, [
        el("li", { textContent: "DNS: 2'-dezoxiribóz (nincs 2'-OH → lúgban stabilisabb), A=T (2 H-kötés) és G≡C (3 H-kötés) kettős hélix." }),
        el("li", { textContent: "RNS: D-ribóz (2'-OH jelen van), Timin helyett Uracil (A=U), egyszálú másodlagos hajtűkkel." })
      ]);
      container.append(btns, stage, cmp);
    }
  }

  draw();
}

/* ========================================================= LAB 6: KINETICS & MECHANISM */
function renderKineticsLab(container) {
  let profIdx = 0;
  let concRx = 1;
  let concNu = 1;
  let tempMode = "cold"; // cold (-80) vs warm (+40)

  const shortProf = {
    sn2: "SN2 (bimolekuláris)",
    sn1: "SN1 (monomolekuláris)",
    "kin-term": "Kinetikus / Termodin."
  };

  function smoothPath(points, xAt, yAt) {
    if (!points.length) return "";
    let d = `M ${xAt(points[0][0]).toFixed(1)} ${yAt(points[0][1]).toFixed(1)}`;
    for (let i = 1; i < points.length; i++) {
      const p0 = points[i - 1];
      const p1 = points[i];
      const cx = (xAt(p0[0]) + xAt(p1[0])) / 2;
      d += ` C ${cx.toFixed(1)} ${yAt(p0[1]).toFixed(1)}, ${cx.toFixed(1)} ${yAt(p1[1]).toFixed(1)}, ${xAt(p1[0]).toFixed(1)} ${yAt(p1[1]).toFixed(1)}`;
    }
    return d;
  }

  function buildEnergySvg(prof) {
    const W = 400;
    const H = 200;
    const padL = 34;
    const padR = 20;
    const padT = 22;
    const padB = 28;
    const xAt = (px) => padL + (px / 100) * (W - padL - padR);
    const yAt = (pe) => padT + ((100 - pe) / 100) * (H - padT - padB);

    const svg = svgEl("svg", {
      class: "lab-svg",
      viewBox: `0 0 ${W} ${H}`,
      width: W,
      height: H,
      role: "img",
      "aria-label": `${prof.title} energiadiagram`
    });

    svg.append(
      svgEl("line", { x1: padL, y1: padT, x2: padL, y2: H - padB, stroke: "#475569", "stroke-width": 1.6 }),
      svgEl("line", { x1: padL, y1: H - padB, x2: W - padR, y2: H - padB, stroke: "#475569", "stroke-width": 1.6 }),
      svgEl("text", { x: padL - 6, y: padT + 4, "text-anchor": "end", "font-family": "IBM Plex Mono, monospace", "font-size": 11, fill: "#475569" }, "E"),
      svgEl("text", { x: W - padR, y: H - 8, "text-anchor": "end", "font-family": "IBM Plex Sans, sans-serif", "font-size": 11, fill: "#475569" }, "Reakciókoordináta")
    );

    if (prof.dualCurves) {
      svg.append(
        svgEl("path", {
          d: smoothPath(prof.dualCurves.thermo, xAt, yAt),
          fill: "none",
          stroke: "#1D4ED8",
          "stroke-width": tempMode === "warm" ? 3.2 : 1.8,
          opacity: tempMode === "warm" ? 1 : 0.45
        }),
        svgEl("path", {
          d: smoothPath(prof.dualCurves.kinetic, xAt, yAt),
          fill: "none",
          stroke: "#0D6E6E",
          "stroke-width": tempMode === "cold" ? 3.2 : 1.8,
          opacity: tempMode === "cold" ? 1 : 0.45
        })
      );
    } else {
      svg.append(
        svgEl("path", {
          d: smoothPath(prof.points, xAt, yAt),
          fill: "none",
          stroke: "#0D6E6E",
          "stroke-width": 3
        })
      );
    }

    for (const lbl of prof.labels) {
      svg.append(
        svgEl(
          "text",
          {
            x: xAt(lbl.x).toFixed(1),
            y: yAt(lbl.y).toFixed(1),
            "text-anchor": lbl.x > 80 ? "end" : lbl.x < 15 ? "start" : "middle",
            "font-family": "IBM Plex Mono, monospace",
            "font-size": 10.5,
            "font-weight": "600",
            fill: "#0F172A"
          },
          lbl.text
        )
      );
    }
    return svg;
  }

  function draw() {
    const prof = LABS_DATA.reactionProfiles[profIdx];
    container.innerHTML = "";

    const pills = el("div", { className: "lab-tabs" },
      LABS_DATA.reactionProfiles.map((p, i) =>
        el("button", {
          type: "button",
          className: `lab-pill${i === profIdx ? " is-active" : ""}`,
          textContent: shortProf[p.id] || p.title,
          onClick: () => { profIdx = i; draw(); }
        })
      )
    );

    const controls = prof.dualCurves
      ? el("div", { className: "lab-tabs" }, [
          el("button", {
            type: "button",
            className: `lab-pill${tempMode === "cold" ? " is-active" : ""}`,
            textContent: "−80 °C (Kinetikus)",
            onClick: () => { tempMode = "cold"; draw(); }
          }),
          el("button", {
            type: "button",
            className: `lab-pill${tempMode === "warm" ? " is-active is-cobalt" : ""}`,
            textContent: "+40 °C (Termodin.)",
            onClick: () => { tempMode = "warm"; draw(); }
          })
        ])
      : el("div", { className: "lab-tabs" }, [
          ...[1, 2, 3].map((v) =>
            el("button", {
              type: "button",
              className: `lab-pill${concRx === v ? " is-active" : ""}`,
              textContent: `[RX] ${v}×`,
              onClick: () => { concRx = v; draw(); }
            })
          ),
          ...[1, 2, 3].map((v) =>
            el("button", {
              type: "button",
              className: `lab-pill${concNu === v ? " is-active is-cobalt" : ""}`,
              textContent: `[Nu⁻] ${v}×`,
              onClick: () => { concNu = v; draw(); }
            })
          )
        ]);

    const rateMult = prof.id === "sn2" ? concRx * concNu : concRx;
    const rateSummary = prof.dualCurves
      ? (tempMode === "cold" ? "1,2-termék: 80% (gyorsabb) · 1,4-termék: 20%" : "1,2-termék: 20% · 1,4-termék: 80% (stabilabb)")
      : `Relatív sebesség (v/v0): ${rateMult}× (${prof.id === "sn1" ? "független a [Nu⁻]-tól" : "arányos mindkét koncentrációval"})`;

    const stage = el("div", { className: "svg-stage" }, [
      buildEnergySvg(prof),
      el("div", { className: "lab-stat-line" }, [
        el("span", { textContent: prof.rateLaw }),
        el("span", { textContent: rateSummary })
      ])
    ]);

    const meta = el("ul", { className: "lab-info-list" }, [
      el("li", { textContent: `Rendűség: ${prof.order}` }),
      el("li", { textContent: `Sztereokémia: ${prof.stereo}` }),
      el("li", { textContent: `Körülmények: ${prof.favoredBy}` })
    ]);

    container.append(pills, controls, stage, el("p", { className: "lab-note", textContent: prof.explanation }), meta);
  }

  draw();
}

/* ========================================================= LAB 7: SPECTROSCOPY */
function renderSpectroLab(container, { state, onStateChange } = {}) {
  let subTab = "puzzles";
  let puzIdx = 0;
  let peakIdx = 0;
  let pascalN = 3;
  let refFilter = "all";

  const shortPuzzleNames = {
    "etil-acetat-vs-metil-propionat": "1. Észter (C4H8O2)",
    "metil-propionat": "2. Észter (C4H8O2)",
    butiraldehid: "3. Aldehid (C4H8O)",
    "1-brombutan": "4. Alkil-Br (C4H9Br)"
  };

  const REF_ROWS = [
    { method: "1H-NMR", range: "0,8–1,6 ppm", feature: "Alkil C–H (CH3, CH2)", note: "n+1 Pascal-hasadás; elektronegatív atom lejjebb (nagyobb δ felé) tolja." },
    { method: "1H-NMR", range: "3,3–4,4 ppm", feature: "O–CH3 / O–CH2 / Br–CH2", note: "Az oxigén vagy halogén erős −I hatása árnyékolatlanabbá teszi." },
    { method: "1H-NMR", range: "6,5–8,2 ppm", feature: "Aromás gyűrűs protonok", note: "Gyűrűáram diamágneses anizotrópiája." },
    { method: "1H-NMR", range: "9,5–10,1 ppm", feature: "Aldehid (–CHO)", note: "Nagyon jellegzetes karbonszomszédos proton; 1H integrál." },
    { method: "1H-NMR", range: "10–13 ppm", feature: "Karboxil (–COOH)", note: "Széles, H-kötések miatt változó helyzetű savas proton." },
    { method: "13C-NMR", range: "165–180 ppm", feature: "Karboxil / Észter / Amid C=O", note: "Heteroatom + O donáció kissé feljebb tartja, mint a ketont." },
    { method: "13C-NMR", range: "195–215 ppm", feature: "Aldehid / Keton C=O", note: "Legmagasabb kémiai eltolódás (legkevésbé árnyékolt szén)." },
    { method: "IR", range: "3200–3550 cm⁻¹", feature: "O–H (széles) / N–H (éles)", note: "H-híd szélesíti az alkohol/karbonsav O–H sávját." },
    { method: "IR", range: "1680–1755 cm⁻¹", feature: "C=O vegyértékrezgés", note: "Észter ~1740, keton ~1715, konjugált vagy amid alacsonyabb." },
    { method: "IR", range: "2720 & 2820 cm⁻¹", feature: "Aldehid C–H dublet", note: "Fermi-rezonancia miatt kettős sáv az aldehideknél." },
    { method: "MS", range: "M és M+2 ≈ 1:1", feature: "Bróm izotóppár (79Br/81Br)", note: "Klórnál (35Cl/37Cl) az arány 3:1; páratlan M⁺ páratlan N-re utal." },
    { method: "UV-Vis", range: "200–400+ nm", feature: "π→π* és n→π* átmenetek", note: "Hosszabb konjugált π-rendszer → kisebb HOMO–LUMO rés → vöröseltolódás (batokróm)." }
  ];

  function pascalRow(n) {
    let row = [1];
    for (let i = 0; i < n; i++) {
      const next = [1];
      for (let j = 0; j < row.length - 1; j++) next.push(row[j] + row[j + 1]);
      next.push(1);
      row = next;
    }
    return row;
  }

  function buildPascalSvg(n) {
    const coeffs = pascalRow(n);
    const maxC = Math.max(...coeffs);
    const W = 380;
    const H = 152;
    const baseY = H - 30;
    const svg = svgEl("svg", { class: "lab-svg", viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: "img", "aria-label": `n=${n} Pascal-háromszög multiplet` });
    svg.append(svgEl("line", { x1: 24, y1: baseY, x2: W - 24, y2: baseY, stroke: "#475569", "stroke-width": 1.6 }));
    const cx = W / 2;
    const step = 30;
    coeffs.forEach((c, idx) => {
      const x = cx + (idx - (coeffs.length - 1) / 2) * step;
      const h = (c / maxC) * 90;
      svg.append(
        svgEl("line", { x1: x, y1: baseY, x2: x, y2: baseY - h, stroke: "#0D6E6E", "stroke-width": 3, "stroke-linecap": "round" }),
        svgEl("text", { x, y: baseY - h - 6, "text-anchor": "middle", "font-family": "IBM Plex Mono, monospace", "font-size": 11, "font-weight": "600", fill: "#1E3A8A" }, String(c))
      );
    });
    return svg;
  }

  function draw() {
    container.innerHTML = "";
    const subTabs = el("div", { className: "lab-tabs" }, [
      el("button", { type: "button", className: `lab-pill${subTab === "puzzles" ? " is-active" : ""}`, textContent: "Ismeretlen feladatok", onClick: () => { subTab = "puzzles"; draw(); } }),
      el("button", { type: "button", className: `lab-pill${subTab === "pascal" ? " is-active" : ""}`, textContent: "Pascal (n+1) hasadás", onClick: () => { subTab = "pascal"; draw(); } }),
      el("button", { type: "button", className: `lab-pill${subTab === "table" ? " is-active" : ""}`, textContent: "Referencia táblázat", onClick: () => { subTab = "table"; draw(); } })
    ]);
    container.append(subTabs);

    if (subTab === "puzzles") {
      const puz = LABS_DATA.spectroPuzzles[puzIdx];
      const solvedMap = state?.solvedSpectro || {};
      const userAns = solvedMap[puz.id];

      const pills = el("div", { className: "lab-tabs" },
        LABS_DATA.spectroPuzzles.map((p, i) =>
          el("button", {
            type: "button",
            className: `lab-pill${i === puzIdx ? " is-active" : ""}`,
            textContent: shortPuzzleNames[p.id] || p.title,
            onClick: () => { puzIdx = i; peakIdx = 0; draw(); }
          })
        )
      );

      const safePeakIdx = Math.min(peakIdx, puz.peaks1H.length - 1);
      const activePeak = puz.peaks1H[safePeakIdx];
      const stage = el("div", { className: "svg-stage" }, [
        buildNmrSvg(puz.peaks1H, safePeakIdx, (idx) => { peakIdx = idx; draw(); }, 520, 180),
        el("div", { className: "lab-stat-line" }, [
          el("span", { textContent: `Kattintott csúcs: δ ${activePeak.ppm.toFixed(2)} ppm (${activePeak.integral}, ${activePeak.mult})` }),
          el("span", { textContent: userAns === puz.correctIndex ? `Hozzárendelés: ${activePeak.assign}` : "Tipp: kattints más csúcsra is!" })
        ])
      ]);

      const clues = el("ul", { className: "lab-info-list" }, [
        el("li", { textContent: `1H-NMR feladat: ${puz.prompt}` }),
        el("li", { textContent: `13C-NMR: ${puz.peaks13C}` }),
        el("li", { textContent: `IR / MS adat: ${puz.irClue}` })
      ]);

      const opts = el("div", { className: "quiz-options", style: "margin-top:12px" },
        puz.options.map((opt, i) => {
          let cls = "quiz-opt";
          if (userAns !== undefined) {
            if (i === puz.correctIndex) cls += " is-correct";
            else if (i === userAns) cls += " is-wrong";
          }
          return el("button", {
            type: "button",
            className: cls,
            textContent: opt,
            onClick: () => {
              onStateChange?.({ type: "solveSpectro", puzzleId: puz.id, choice: i });
              if (!state?.solvedSpectro) state.solvedSpectro = {};
              state.solvedSpectro[puz.id] = i;
              draw();
            }
          });
        })
      );

      container.append(pills, stage, clues, opts);
      if (userAns !== undefined) {
        const ok = userAns === puz.correctIndex;
        container.append(
          el("p", {
            className: `quiz-why ${ok ? "is-correct" : "is-wrong"}`,
            textContent: (ok ? "Helyes azonosítás. " : "Ez nem a megfelelő izomer. ") + puz.why
          })
        );
      }
    } else if (subTab === "pascal") {
      const names = ["szingulet", "dublet", "triplet", "kvartett", "kvintett", "szextett", "szeptett"];
      const coeffs = pascalRow(pascalN);
      const examples = [
        "CH3–C(=O)– (nincs szomszédos H → szingulet)",
        "–CH–CH3 vagy –CH–Cl2 (1 szomszédos H → 1:1 dublet)",
        "–CH2–CH3 metilén mellette CH2 van → 1:2:1 triplet",
        "–CH2–CH3 etilcsoport –CH2– jele → 1:3:3:1 kvartett",
        "–CH2–CH2–CH2– középső metilén (4 szomszéd) → kvintett",
        "–CH2–CH2–CH3 (2 + 3 = 5 szomszéd) → szextett",
        "–CH(CH3)2 izopropil metin protonja (6 szomszéd) → szeptett"
      ];

      const sliderRow = el("div", { className: "lab-range-row" }, [
        el("label", { for: "pascal-n-slider", className: "lab-readout", textContent: `Szomszédos ekvivalens protonok (n = ${pascalN})` }),
        el("input", {
          id: "pascal-n-slider",
          className: "lab-range",
          type: "range",
          min: 0,
          max: 6,
          step: 1,
          value: pascalN,
          "aria-label": "Szomszédos protonok száma",
          onInput: (e) => { pascalN = Number(e.target.value); draw(); }
        }),
        el("span", { className: "lab-readout", textContent: `${pascalN + 1} vonal (${names[pascalN]})` })
      ]);

      const stage = el("div", { className: "svg-stage" }, [
        buildPascalSvg(pascalN),
        el("div", { className: "lab-stat-line" }, [
          el("span", { textContent: `Intenzitásarány: ${coeffs.join(":")}` }),
          el("span", { textContent: examples[pascalN] })
        ])
      ]);
      container.append(sliderRow, stage);
    } else {
      const filters = el("div", { className: "lab-tabs" },
        [["all", "Összes"], ["1H-NMR", "1H-NMR"], ["13C-NMR", "13C-NMR"], ["IR", "IR"], ["MS", "MS"], ["UV-Vis", "UV-Vis"]].map(([val, lbl]) =>
          el("button", {
            type: "button",
            className: `lab-pill${refFilter === val ? " is-active" : ""}`,
            textContent: lbl,
            onClick: () => { refFilter = val; draw(); }
          })
        )
      );

      const rows = REF_ROWS.filter((r) => refFilter === "all" || r.method === refFilter);
      const table = el("table", { className: "ref-table" }, [
        el("thead", {}, el("tr", {}, [
          el("th", { textContent: "Módszer" }),
          el("th", { textContent: "Tartomány" }),
          el("th", { textContent: "Csoport / jel" }),
          el("th", { textContent: "Miért fontos?" })
        ])),
        el("tbody", {}, rows.map((r) =>
          el("tr", {}, [
            el("td", { textContent: r.method }),
            el("td", { className: "mono-cell", textContent: r.range }),
            el("td", { textContent: r.feature }),
            el("td", { textContent: r.note })
          ])
        ))
      ]);
      container.append(filters, el("div", { className: "ref-table-wrap" }, table));
    }
  }

  draw();
}

export function mountLab(container, labId, opts = {}) {
  if (!container) return;
  if (labId === "smiles") renderSmilesLab(container);
  else if (labId === "conformer") renderConformerLab(container);
  else if (labId === "cip") renderCipLab(container);
  else if (labId === "huckel") renderHuckelLab(container);
  else if (labId === "bio") renderBioLab(container);
  else if (labId === "kinetics") renderKineticsLab(container);
  else if (labId === "spectro") renderSpectroLab(container, opts);
  else renderSmilesLab(container);
}
