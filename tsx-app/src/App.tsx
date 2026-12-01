import { Component, useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import {
  designs,
  getDesign,
  getDesignSummary,
  getLocalImage,
  includedGuideTopics,
  kindCounts,
  loadCode,
  loadDetail,
  loadGuide,
  loadPreview,
  loadPrompt,
  loadWorkflowPrompt,
  mcpTools,
  parsePromptText,
  promptCount,
  workflowPrompts,
  type Design,
  type DesignDetail,
  type DesignKind,
  type LibraryKind,
} from "./data";

type DetailTab = "preview" | "code" | "prompt";
type KitTab = "prompts" | "guides" | "tools";
type Notice = { message: string; id: number } | null;
type SearchRecord = { slug: string; summary: string; tastes: string[]; lessons: string[] };

const gridPreviewSubscriptions = new Map<Element, (nearViewport: boolean) => void>();
let gridPreviewObserver: IntersectionObserver | null = null;
let gridPreviewFallbackListening = false;

function checkGridPreviewVisibility() {
  const buffer = 96;
  for (const [element, notify] of gridPreviewSubscriptions) {
    const bounds = element.getBoundingClientRect();
    notify(bounds.bottom >= -buffer && bounds.top <= window.innerHeight + buffer);
  }
}

function observeGridPreview(element: Element, notify: (nearViewport: boolean) => void) {
  gridPreviewSubscriptions.set(element, notify);
  if (typeof IntersectionObserver !== "undefined") {
    if (!gridPreviewObserver) {
      gridPreviewObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) gridPreviewSubscriptions.get(entry.target)?.(entry.isIntersecting);
      }, { rootMargin: "96px 0px" });
    }
    gridPreviewObserver.observe(element);
  } else {
    if (!gridPreviewFallbackListening) {
      window.addEventListener("scroll", checkGridPreviewVisibility, { passive: true });
      window.addEventListener("resize", checkGridPreviewVisibility);
      gridPreviewFallbackListening = true;
    }
    checkGridPreviewVisibility();
  }

  return () => {
    gridPreviewObserver?.unobserve(element);
    gridPreviewSubscriptions.delete(element);
    if (!gridPreviewSubscriptions.size && gridPreviewFallbackListening) {
      window.removeEventListener("scroll", checkGridPreviewVisibility);
      window.removeEventListener("resize", checkGridPreviewVisibility);
      gridPreviewFallbackListening = false;
    }
  };
}

const kindLabels: Record<LibraryKind, string> = {
  all: "All designs",
  website: "Websites",
  app: "App screens",
  component: "Components",
};

const kindSingular: Record<DesignKind, string> = {
  website: "Website",
  app: "App screen",
  component: "Component",
};

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "search":
      return <svg {...shared}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.1 4.1" /></svg>;
    case "spark":
      return <svg {...shared}><path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></svg>;
    case "arrow-right":
      return <svg {...shared}><path d="M4 12h15" /><path d="m13 5 7 7-7 7" /></svg>;
    case "arrow-left":
      return <svg {...shared}><path d="M20 12H5" /><path d="m11 5-7 7 7 7" /></svg>;
    case "close":
      return <svg {...shared}><path d="m6 6 12 12M18 6 6 18" /></svg>;
    case "copy":
      return <svg {...shared}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>;
    case "download":
      return <svg {...shared}><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M5 17v3h14v-3" /></svg>;
    case "code":
      return <svg {...shared}><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-11-4 14" /></svg>;
    case "cube":
      return <svg {...shared}><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4.4 7.7 7.6 4.4 7.6-4.4M12 12v9" /></svg>;
    case "book":
      return <svg {...shared}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" /><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" /></svg>;
    case "grid":
      return <svg {...shared}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>;
    case "link":
      return <svg {...shared}><path d="M10 13.8a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.7 1.7" /><path d="M14 10.2a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 19l1.7-1.7" /></svg>;
    case "filter":
      return <svg {...shared}><path d="M4 6h16M7 12h10m-7 6h4" /></svg>;
    case "command":
      return <svg {...shared}><path d="M9 7V5a2.5 2.5 0 1 0-2.5 2.5H9Zm0 0h6m0 0h2.5A2.5 2.5 0 1 0 15 5v2Zm0 0v10m0 0v2.5a2.5 2.5 0 1 0 2.5-2.5H15Zm0 0H9m0 0H6.5A2.5 2.5 0 1 0 9 19.5V17Zm0 0V7" /></svg>;
    default:
      return <svg {...shared}><circle cx="12" cy="12" r="8" /></svg>;
  }
}

function formatKind(kind: DesignKind) {
  return kind === "app" ? "App" : kind;
}

function getInitialSelection() {
  const params = new URLSearchParams(window.location.search);
  return getDesign(params.get("block"));
}

function getInitialKind(): LibraryKind {
  const queryKind = new URLSearchParams(window.location.search).get("kind");
  if (queryKind === "all" || queryKind === "component" || queryKind === "website" || queryKind === "app") return queryKind;
  return "all";
}

function fileName(design: Design) {
  return design.slug + ".tsx";
}

function makeIntegrationPrompt(design: Design, detail: DesignDetail | null) {
  const summary = getDesignSummary(detail);
  const lines = [
    "Help me add this Construct Design component to my React project using the attached local TSX source.",
    "",
    "Design: " + design.title + " (" + kindSingular[design.kind] + " · " + design.category + ")",
    "Source file: " + design.codePath,
    summary ? "\nWhat it does:\n" + summary : "",
    "\nKeep its existing visual treatment and interaction. Adapt only the copy, props, and colors needed for my project. Show the exact import and JSX usage, and keep the component self-contained.",
  ];
  return lines.filter(Boolean).join("\n");
}

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "true");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }
}

function saveTsx(design: Design, source: string) {
  const file = new Blob([source], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName(design);
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function App() {
  const initialSelection = getInitialSelection();
  const [activeKind, setActiveKind] = useState<LibraryKind>(() => getInitialKind());
  const [activeCategory, setActiveCategory] = useState(() => new URLSearchParams(window.location.search).get("category") ?? "all");
  const [selected, setSelected] = useState<Design | null>(initialSelection);
  const [search, setSearch] = useState("");
  const [promptOnly, setPromptOnly] = useState(false);
  const [searchIndex, setSearchIndex] = useState<SearchRecord[]>([]);
  const [detailTab, setDetailTab] = useState<DetailTab>("preview");
  const [detail, setDetail] = useState<DesignDetail | null>(null);
  const [source, setSource] = useState("");
  const [designPrompt, setDesignPrompt] = useState("");
  const [detailLoading, setDetailLoading] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [kitOpen, setKitOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const detailDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!search.trim() || searchIndex.length > 0) return;
    let current = true;
    import("./search-index.json")
      .then((module) => { if (current) setSearchIndex(module.default as SearchRecord[]); })
      .catch(() => { if (current) setNotice({ message: "The local search index could not be opened.", id: Date.now() }); });
    return () => { current = false; };
  }, [search, searchIndex.length]);

  const searchMap = useMemo(() => new Map(searchIndex.map((entry) => [entry.slug, entry])), [searchIndex]);

  const categories = useMemo(() => {
    const visible = activeKind === "all" ? designs : designs.filter((design) => design.kind === activeKind);
    return Array.from(new Set(visible.map((design) => design.category))).sort((a, b) => a.localeCompare(b));
  }, [activeKind]);

  const visibleDesigns = useMemo(() => {
    const term = search.trim().toLowerCase();
    return designs.filter((design) => {
      const matchesKind = activeKind === "all" || design.kind === activeKind;
      const matchesCategory = activeCategory === "all" || design.category === activeCategory;
      const matchesPrompt = !promptOnly || Boolean(design.promptPath);
      const entry = searchMap.get(design.slug);
      const matchesSearch = !term || [
        design.title,
        design.slug,
        design.category,
        design.kind,
        formatKind(design.kind),
        entry?.summary ?? "",
        ...(entry?.tastes ?? []),
        ...(entry?.lessons ?? []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(term);
      return matchesKind && matchesCategory && matchesPrompt && matchesSearch;
    });
  }, [activeKind, activeCategory, promptOnly, search, searchMap]);

  useEffect(() => {
    if (activeCategory !== "all" && !categories.includes(activeCategory)) setActiveCategory("all");
  }, [activeCategory, categories]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && kitOpen) {
        event.preventDefault();
        setKitOpen(false);
        return;
      }
      if (kitOpen) return;
      const target = event.target as HTMLElement | null;
      const editing = target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      } else if (event.key === "/" && !editing) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [kitOpen]);

  useEffect(() => {
    const id = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(id);
  }, [notice]);

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected?.slug]);

  useEffect(() => {
    if (!selected || new URLSearchParams(window.location.search).has("block")) return;
    const params = new URLSearchParams(window.location.search);
    params.set("block", selected.slug);
    if (activeKind === "all") params.delete("kind");
    else params.set("kind", activeKind);
    window.history.replaceState({}, "", window.location.pathname + "?" + params.toString());
  }, []);

  useEffect(() => {
    if (!selected) {
      setDetail(null);
      setSource("");
      setDesignPrompt("");
      return;
    }

    let current = true;
    setDetailLoading(true);
    setDetail(null);
    setSource("");
    setDesignPrompt("");
    const tasks: Promise<unknown>[] = [loadDetail(selected), loadCode(selected)];
    if (selected.promptPath) tasks.push(loadPrompt(selected.promptPath));

    Promise.all(tasks)
      .then((values) => {
        if (!current) return;
        setDetail(values[0] as DesignDetail);
        setSource(values[1] as string);
        if (selected.promptPath) setDesignPrompt(parsePromptText(values[2] as string));
      })
      .catch(() => {
        if (current) setNotice({ message: "A local file could not be opened.", id: Date.now() });
      })
      .finally(() => {
        if (current) setDetailLoading(false);
      });

    return () => {
      current = false;
    };
  }, [selected]);

  function updateUrl(next: Design | null) {
    const params = new URLSearchParams(window.location.search);
    if (next) {
      params.set("block", next.slug);
    } else {
      params.delete("block");
    }
    if (activeKind === "all") params.delete("kind");
    else params.set("kind", activeKind);
    if (activeCategory === "all") params.delete("category");
    else params.set("category", activeCategory);
    const query = params.toString();
    window.history.replaceState({}, "", window.location.pathname + (query ? "?" + query : ""));
  }

  function openDesign(design: Design) {
    setSelected(design);
    setDetailTab("preview");
    updateUrl(design);
  }

  function closeDetail() {
    setSelected(null);
    updateUrl(null);
  }

  function changeKind(kind: LibraryKind) {
    setActiveKind(kind);
    setActiveCategory("all");
    setPromptOnly(false);
  }

  function moveSelection(direction: -1 | 1) {
    if (!selected || visibleDesigns.length < 2) return;
    const index = visibleDesigns.findIndex((design) => design.slug === selected.slug);
    const nextIndex = index < 0 ? 0 : (index + direction + visibleDesigns.length) % visibleDesigns.length;
    openDesign(visibleDesigns[nextIndex]);
  }

  async function notifyCopy(value: string, label: string) {
    const copied = await copyText(value);
    setNotice({ message: copied ? label + " copied" : "Copy was blocked by the browser", id: Date.now() });
  }

  const filteredSelected = selected ? visibleDesigns.some((design) => design.slug === selected.slug) : false;
  const columnsClass = "workspace-layout";

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Construct Design home">
          <span className="brand-code">C<span>/</span></span>
          <span className="brand-name">Construct library</span>
          <span className="brand-divider" />
          <span className="brand-context">LOCAL TSX INDEX</span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#library">Library</a>
          <button className="nav-link" onClick={() => setKitOpen(true)}>Prompts & guides</button>
          <a className="nav-link" href="#about">About this snapshot</a>
        </nav>
        <div className="top-actions">
          <button className="prompt-kit-button" onClick={() => setKitOpen(true)}>
            <Icon name="spark" size={16} />
            <span>Prompt kit</span>
            <span className="button-count">3</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="intro-section">
          <div className="intro-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> LOCAL SNAPSHOT <span className="eyebrow-divider">/</span> 01</div>
            <h1>Real designs.<br /><em>Source in reach.</em></h1>
            <p>344 components, website designs, and app screens from this local export. Preview the real TSX, inspect its source, and copy a prompt for your build.</p>
          </div>
          <div className="intro-note">
            <div className="note-index">A SIMPLE WORKFLOW</div>
            <ol className="workflow-list">
              <li><span>01</span><span>Preview the running component</span></li>
              <li><span>02</span><span>Inspect or copy its TSX</span></li>
              <li><span>03</span><span>Take a prompt into your build</span></li>
            </ol>
            <button type="button" className="text-link" onClick={() => setKitOpen(true)}>Open prompt kit <Icon name="arrow-right" size={15} /></button>
          </div>
        </section>

        <section className="stats-row" aria-label="Local snapshot contents">
          <div className="stat-lead"><span className="stat-number">{kindCounts.all}</span><span className="stat-label">designs</span></div>
          <div className="stat-item"><span className="stat-number">{kindCounts.component}</span><span className="stat-label">components</span></div>
          <div className="stat-item"><span className="stat-number">{kindCounts.website}</span><span className="stat-label">websites</span></div>
          <div className="stat-item"><span className="stat-number">{kindCounts.app}</span><span className="stat-label">app screens</span></div>
          <button className={promptOnly ? "stat-prompt is-active" : "stat-prompt"} aria-pressed={promptOnly} onClick={() => setPromptOnly(!promptOnly)}>
            <span className="stat-number">{promptCount}</span><span className="stat-label">prompts <span className="stat-arrow">↗</span></span>
          </button>
        </section>

        <section id="library" className="library-section">
          <div className="library-heading">
            <div>
              <div className="eyebrow muted"><Icon name="grid" size={14} /> SOURCE INDEX</div>
              <h2>Choose a starting point.</h2>
            </div>
            <div className="library-status" role="status" aria-live="polite"><span className="status-live" /> {visibleDesigns.length} shown <span className="status-separator">·</span> all files local</div>
          </div>

          <div className="kind-tabs" role="group" aria-label="Filter by design type">
            {(["all", "component", "website", "app"] as LibraryKind[]).map((kind) => (
              <button
                key={kind}
                aria-pressed={activeKind === kind}
                className={activeKind === kind ? "kind-tab is-active" : "kind-tab"}
                onClick={() => changeKind(kind)}
              >
                <span>{kindLabels[kind]}</span><span className="tab-count">{kindCounts[kind]}</span>
              </button>
            ))}
          </div>

          <div className="filter-row">
            <div className="category-scroll" role="group" aria-label="Filter by category">
              <button aria-pressed={activeCategory === "all"} className={activeCategory === "all" ? "category-chip is-active" : "category-chip"} onClick={() => setActiveCategory("all")}>All categories</button>
              {categories.map((category) => {
                const count = designs.filter((design) => (activeKind === "all" || design.kind === activeKind) && design.category === category).length;
                return <button key={category} aria-pressed={activeCategory === category} className={activeCategory === category ? "category-chip is-active" : "category-chip"} onClick={() => setActiveCategory(category)}>{category}<span>{count}</span></button>;
              })}
            </div>
            <div className="search-wrap">
              <Icon name="search" size={17} />
              <input ref={searchRef} type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the library" aria-label="Search designs" />
              {search ? <button className="clear-search" aria-label="Clear search" onClick={() => setSearch("")}><Icon name="close" size={15} /></button> : <span className="search-shortcut"><Icon name="command" size={12} /> K</span>}
            </div>
          </div>

          <div className={columnsClass}>
            <section className="catalog-column" aria-label="Designs">
              {visibleDesigns.length > 0 ? (
                <div className="design-grid">
                  {visibleDesigns.map((design) => (
                    <DesignCard key={design.slug} design={design} selected={selected?.slug === design.slug} onOpen={openDesign} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span className="empty-icon"><Icon name="search" size={22} /></span>
                  <h3>No designs found</h3>
                  <p>Try another name, category, or design type.</p>
                  <button className="secondary-button" onClick={() => { setSearch(""); setActiveCategory("all"); setPromptOnly(false); }}>Clear filters</button>
                </div>
              )}
            </section>

          </div>
        </section>

        <section id="about" className="about-section">
          <div className="about-heading">
          <div className="eyebrow muted">THE SNAPSHOT</div>
            <h2>Built from the files in this workspace.</h2>
          </div>
          <div className="about-grid">
            <div><span className="about-index">01</span><h3>Real source</h3><p>Each code view loads the original TSX file from the local export. Preview mode runs that same component in place.</p></div>
            <div><span className="about-index">02</span><h3>Useful prompts</h3><p>Browse the included design prompts and original workflow prompts. Copy a ready-to-use brief or a complete code-and-prompt bundle.</p></div>
            <div><span className="about-index">03</span><h3>Offline by design</h3><p>Images, guides, and design notes are served from this workspace. The showcase does not call the original API.</p></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#top"><span className="brand-code">C<span>/</span></span><span className="brand-name">Construct library</span></a>
        <span>344 designs · fetched assets and TSX · local showcase</span>
        <button onClick={() => setKitOpen(true)}>Open prompt kit <Icon name="arrow-right" size={14} /></button>
      </footer>

      {selected && (
        <dialog
          ref={detailDialogRef}
          className="detail-dialog"
          aria-labelledby={"detail-title-" + selected.slug}
          onCancel={(event) => { event.preventDefault(); closeDetail(); }}
          onClick={(event) => { if (event.target === event.currentTarget) closeDetail(); }}
        >
          <DetailPanel
            design={selected}
            detail={detail}
            source={source}
            designPrompt={designPrompt}
            loading={detailLoading}
            tab={detailTab}
            onTab={setDetailTab}
            onClose={closeDetail}
            onPrevious={() => moveSelection(-1)}
            onNext={() => moveSelection(1)}
            onCopy={notifyCopy}
            filtered={filteredSelected}
            onOpenKit={() => { closeDetail(); setKitOpen(true); }}
          />
        </dialog>
      )}
      {kitOpen && <PromptKit onClose={() => setKitOpen(false)} onCopy={notifyCopy} />}
      {notice && <div key={notice.id} className="toast" role="status"><span className="toast-check">✓</span>{notice.message}</div>}
    </div>
  );
}

function DesignCard({ design, selected, onOpen }: { design: Design; selected: boolean; onOpen: (design: Design) => void }) {
  const motif = Array.from(design.slug).reduce((seed, character) => seed + character.charCodeAt(0), 0) % 5 + 1;
  const artworkClass = "card-art card-art-" + design.kind + " motif-" + motif;
  return (
    <article className={selected ? "design-card is-selected" : "design-card"}>
      <div className={artworkClass}>
        {design.assetPaths[0] ? <img src={getLocalImage(design.assetPaths[0])} alt="" loading="lazy" /> : <CardMotif design={design} />}
        <div className="art-overlay" />
        <GridCardPreview design={design} />
        <div className="card-meta"><span>{formatKind(design.kind)}</span><span>{design.category}</span></div>
        <span className="card-open"><Icon name="arrow-right" size={15} /></span>
        {design.promptPath && <span className="card-prompt"><Icon name="spark" size={11} /> Prompt</span>}
      </div>
      <div className="card-caption" aria-hidden="true"><span className="card-title">{design.title}</span><span className="card-slug">/{design.slug}</span></div>
      <button
        type="button"
        className="card-select-button"
        onClick={() => onOpen(design)}
        aria-label={`Preview ${design.title}, ${formatKind(design.kind)} · ${design.category}`}
        aria-pressed={selected}
      />
    </article>
  );
}

function GridCardPreview({ design }: { design: Design }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [Preview, setPreview] = useState<ComponentType<any> | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    return observeGridPreview(host, setNearViewport);
  }, []);

  useEffect(() => {
    if (!nearViewport) return;
    let current = true;
    loadPreview(design)
      .then((module) => {
        if (!current) return;
        const component = (module as { default?: ComponentType<any> }).default;
        if (!component) throw new Error("No default component export");
        setPreview(() => component);
      })
      .catch(() => { if (current) setFailed(true); });
    return () => { current = false; };
  }, [design, nearViewport]);

  return (
    <div ref={hostRef} className="grid-preview-watch" aria-hidden="true" inert>
      {nearViewport && Preview && !failed && <div className="grid-preview-stage"><div className={"grid-preview-live grid-preview-live-" + design.kind}><PreviewBoundary><Preview /></PreviewBoundary></div></div>}
    </div>
  );
}

class PreviewBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function CardMotif({ design }: { design: Design }) {
  return (
    <div className="motif-art" aria-hidden="true">
      <span className="motif-graphic" />
      <span className="motif-orbit motif-orbit-one" />
      <span className="motif-orbit motif-orbit-two" />
      <span className="motif-mark">{design.title.slice(0, 1).toUpperCase()}</span>
      <span className="motif-label">{design.category.toUpperCase()}</span>
      <span className="motif-index">{design.slug}</span>
    </div>
  );
}

function LivePreview({ design }: { design: Design }) {
  const [Preview, setPreview] = useState<ComponentType<any> | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let current = true;
    setPreview(null);
    setError(false);
    loadPreview(design)
      .then((module) => {
        if (!current) return;
        const component = (module as { default?: ComponentType<any> }).default;
        if (!component) throw new Error("No default component export");
        setPreview(() => component);
      })
      .catch(() => {
        if (current) setError(true);
      });
    return () => { current = false; };
  }, [design]);

  if (error) return <PreviewFallback design={design} />;
  if (!Preview) return <div className="preview-loading"><span className="spinner" />Loading the local TSX preview…</div>;

  const frameClass = design.kind === "app" ? "preview-canvas app-canvas" : "preview-canvas";
  return <div className={frameClass}><div className="preview-live"><Preview /></div></div>;
}

function PreviewFallback({ design }: { design: Design }) {
  return (
    <div className="preview-fallback">
      {design.assetPaths[0] && <img src={getLocalImage(design.assetPaths[0])} alt="" />}
      <span className="fallback-kind">{formatKind(design.kind)} · {design.category}</span>
      <h3>{design.title}</h3>
      <p>The original TSX is available in the Code tab. This file could not mount as a standalone preview.</p>
    </div>
  );
}

function DetailPanel({
  design,
  detail,
  source,
  designPrompt,
  loading,
  tab,
  onTab,
  onClose,
  onPrevious,
  onNext,
  onCopy,
  filtered,
  onOpenKit,
}: {
  design: Design;
  detail: DesignDetail | null;
  source: string;
  designPrompt: string;
  loading: boolean;
  tab: DetailTab;
  onTab: (tab: DetailTab) => void;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onCopy: (value: string, label: string) => Promise<void>;
  filtered: boolean;
  onOpenKit: () => void;
}) {
  const [localPrompt, setLocalPrompt] = useState("");
  const activePrompt = designPrompt || localPrompt;
  const generatedPrompt = makeIntegrationPrompt(design, detail);
  const lineCount = source ? source.split("\n").length : 0;
  const summary = getDesignSummary(detail);

  useEffect(() => {
    setLocalPrompt(design.promptPath ? "" : generatedPrompt);
  }, [design.slug, design.promptPath, generatedPrompt]);

  function copyBundle() {
    const prompt = activePrompt || generatedPrompt;
    const bundle = prompt + "\n\n--- Local TSX source: " + design.codePath + " ---\n\n" + source;
    void onCopy(bundle, "Code and prompt");
  }

  return (
    <aside className="detail-panel" aria-label={design.title + " details"}>
      <div className="detail-topline">
        <span className="detail-category">{design.category}<span> · </span>{lineCount || "—"} lines</span>
        <div className="detail-top-actions">
          <button className="icon-button" aria-label="Previous design" onClick={onPrevious}><Icon name="arrow-left" size={17} /></button>
          <button className="icon-button" aria-label="Next design" onClick={onNext}><Icon name="arrow-right" size={17} /></button>
          <button className="icon-button" aria-label="Copy direct link" onClick={() => void onCopy(window.location.href, "Design link")}><Icon name="link" size={17} /></button>
          <button className="icon-button" aria-label="Close details" autoFocus onClick={onClose}><Icon name="close" size={18} /></button>
        </div>
      </div>

      <div className="detail-heading">
        <span className="detail-type">{kindSingular[design.kind]}</span>
        <h2 id={"detail-title-" + design.slug}>{design.title}</h2>
        {summary && <p>{summary}</p>}
      </div>

      <div className="detail-tabs" role="group" aria-label="Design details">
        <button aria-pressed={tab === "preview"} className={tab === "preview" ? "detail-tab is-active" : "detail-tab"} onClick={() => onTab("preview")}><Icon name="cube" size={15} /> Preview</button>
        <button aria-pressed={tab === "code"} className={tab === "code" ? "detail-tab is-active" : "detail-tab"} onClick={() => onTab("code")}><Icon name="code" size={15} /> Code <span className="tab-format">TSX</span></button>
        <button aria-pressed={tab === "prompt"} className={tab === "prompt" ? "detail-tab is-active" : "detail-tab"} onClick={() => onTab("prompt")}><Icon name="spark" size={15} /> Prompt</button>
      </div>

      <div className="detail-content">
        {tab === "preview" && <LivePreview design={design} />}
        {tab === "code" && (
          <div className="code-view">
            <div className="code-toolbar"><span><span className="file-dot" /> {design.codePath}</span><button className="small-copy" onClick={() => void onCopy(source, "TSX source")}><Icon name="copy" size={14} /> Copy</button></div>
            {source ? <pre><code>{source}</code></pre> : <div className="preview-loading"><span className="spinner" />Loading the local source…</div>}
          </div>
        )}
        {tab === "prompt" && (
          <div className="prompt-view">
            <div className="prompt-source"><span className="source-dot" />{design.promptPath ? "Included design prompt" : "Local integration prompt"}</div>
            {loading && !activePrompt ? <div className="preview-loading"><span className="spinner" />Loading the local prompt…</div> : <pre>{activePrompt || generatedPrompt}</pre>}
            {!design.promptPath && <p className="prompt-note">This component has no separate prompt file in the snapshot. This brief is assembled from its local design notes and file path.</p>}
            <button className="button-dark prompt-copy" onClick={() => void onCopy(activePrompt || generatedPrompt, "Prompt")}><Icon name="copy" size={16} /> Copy prompt</button>
          </div>
        )}
      </div>

      {tab !== "code" && <div className="detail-actions">
        <button className="button-dark bundle-button" onClick={copyBundle} disabled={!source}><Icon name="spark" size={17} /> Copy code + prompt</button>
        <div className="detail-secondary-actions">
          <button className="button-outline" onClick={() => void onCopy(source, "TSX source")} disabled={!source}><Icon name="copy" size={16} /> Copy code</button>
          <button className="button-outline" onClick={() => saveTsx(design, source)} disabled={!source}><Icon name="download" size={16} /> .tsx</button>
        </div>
        {detail?.design.tastes && detail.design.tastes.length > 0 && <div className="taste-row"><span>Filed under</span>{detail.design.tastes.slice(0, 3).map((taste) => <span key={taste} className="taste-chip">{taste}</span>)}</div>}
        {!filtered && <button className="return-to-results" onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); }}>Selected outside current filters · return to list ↑</button>}
      </div>}

      {tab === "code" && <div className="code-bottom-actions"><button className="button-outline" onClick={() => void onCopy(source, "TSX source")} disabled={!source}><Icon name="copy" size={15} /> Copy code</button><button className="button-dark" onClick={() => saveTsx(design, source)} disabled={!source}><Icon name="download" size={15} /> Download .tsx</button></div>}
      <button className="detail-prompt-link" onClick={onOpenKit}>Browse all prompts, tools & guides <Icon name="arrow-right" size={14} /></button>
    </aside>
  );
}

function PromptKit({ onClose, onCopy }: { onClose: () => void; onCopy: (value: string, label: string) => Promise<void> }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<KitTab>("prompts");
  const [selectedPrompt, setSelectedPrompt] = useState(workflowPrompts[0]?.name ?? "design_website");
  const [brief, setBrief] = useState("");
  const [promptText, setPromptText] = useState("");
  const [promptLoading, setPromptLoading] = useState(false);
  const [guideKind, setGuideKind] = useState<DesignKind>("website");
  const [guideTopic, setGuideTopic] = useState("process");
  const [guideText, setGuideText] = useState("");
  const [guideLoading, setGuideLoading] = useState(false);
  const [error, setError] = useState("");

  const currentPrompt = workflowPrompts.find((prompt) => prompt.name === selectedPrompt) ?? workflowPrompts[0];
  const topics = useMemo(() => includedGuideTopics(guideKind), [guideKind]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
      document.querySelector<HTMLButtonElement>(".prompt-kit-button")?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (tab !== "prompts" || !currentPrompt) return;
    let current = true;
    setPromptLoading(true);
    setError("");
    loadWorkflowPrompt(currentPrompt.name)
      .then((value) => { if (current) setPromptText(parsePromptText(value)); })
      .catch(() => { if (current) setError("That prompt is not present in the local export."); })
      .finally(() => { if (current) setPromptLoading(false); });
    return () => { current = false; };
  }, [tab, currentPrompt]);

  useEffect(() => {
    if (tab !== "guides" || !topics.includes(guideTopic)) return;
    let current = true;
    setGuideLoading(true);
    setError("");
    loadGuide(guideKind, guideTopic)
      .then((value) => { if (current) setGuideText(value); })
      .catch(() => { if (current) setError("That guide is not present in the local export."); })
      .finally(() => { if (current) setGuideLoading(false); });
    return () => { current = false; };
  }, [tab, guideKind, guideTopic, topics]);

  useEffect(() => {
    if (tab === "guides" && topics.length > 0 && !topics.includes(guideTopic)) setGuideTopic(topics[0]);
  }, [tab, topics, guideTopic]);

  const finalPrompt = useMemo(() => {
    if (!promptText) return "";
    const marker = "(no brief yet: ask me the brief questions from the process guide first, in one short message)";
    if (brief.trim()) return promptText.replace(marker, "\n\nMy brief: " + brief.trim());
    return promptText;
  }, [promptText, brief]);

  return (
    <dialog
      ref={dialogRef}
      className="kit-dialog"
      aria-labelledby="kit-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <section className="kit-modal">
        <header className="kit-header">
          <div><div className="eyebrow muted"><Icon name="spark" size={14} /> YOUR LOCAL TOOLKIT</div><h2 id="kit-title">Prompts, guides & tools.</h2><p>Exact prompt and MCP metadata from the fetched snapshot.</p></div>
          <button className="icon-button modal-close" aria-label="Close prompt kit" autoFocus onClick={onClose}><Icon name="close" size={19} /></button>
        </header>
        <div className="kit-tabs" role="group" aria-label="Toolkit sections">
          <button aria-pressed={tab === "prompts"} className={tab === "prompts" ? "kit-tab is-active" : "kit-tab"} onClick={() => setTab("prompts")}>Workflow prompts <span>3</span></button>
          <button aria-pressed={tab === "guides"} className={tab === "guides" ? "kit-tab is-active" : "kit-tab"} onClick={() => setTab("guides")}>Design guides <span>48</span></button>
          <button aria-pressed={tab === "tools"} className={tab === "tools" ? "kit-tab is-active" : "kit-tab"} onClick={() => setTab("tools")}>MCP tools <span>{mcpTools.length}</span></button>
        </div>

        {tab === "prompts" && (
          <div className="kit-body prompt-kit-body">
            <div className="kit-rail">
              {workflowPrompts.map((prompt, index) => (
                <button key={prompt.name} className={selectedPrompt === prompt.name ? "kit-list-item is-active" : "kit-list-item"} onClick={() => setSelectedPrompt(prompt.name)}>
                  <span className="kit-item-index">0{index + 1}</span><span><strong>{prompt.title}</strong><small>{prompt.name.replaceAll("_", " ")}</small></span><Icon name="arrow-right" size={14} />
                </button>
              ))}
              <div className="kit-rail-note"><span>{promptCount} design prompts</span><p>Website and app entries include original design-specific prompt files.</p></div>
            </div>
            <div className="kit-content">
              {currentPrompt && <><div className="kit-content-heading"><div><span className="detail-type">WORKFLOW PROMPT</span><h3>{currentPrompt.title}</h3><p>{currentPrompt.description}</p></div></div>
                <label className="brief-label" htmlFor="prompt-brief">Add a brief <span>optional</span></label>
                <textarea id="prompt-brief" className="brief-input" rows={3} value={brief} onChange={(event) => setBrief(event.target.value)} placeholder="What are you designing, and who is it for?" />
                <div className="prompt-preview-heading"><span>Ready to paste</span><span>Local copy</span></div>
                <div className="kit-text-preview">{promptLoading ? <div className="preview-loading"><span className="spinner" />Loading prompt…</div> : <pre>{finalPrompt}</pre>}</div>
                {error && <div className="inline-error">{error}</div>}
                <div className="kit-content-actions"><button className="button-dark" disabled={!finalPrompt} onClick={() => void onCopy(finalPrompt, "Workflow prompt")}><Icon name="copy" size={15} /> Copy prompt</button><span>Source: prompts/workflows/{currentPrompt.name}.txt</span></div>
              </>}
            </div>
          </div>
        )}

        {tab === "guides" && (
          <div className="kit-body prompt-kit-body">
            <div className="kit-rail">
              <div className="guide-kind-switch" role="group" aria-label="Guide type">
                {(["website", "app", "component"] as DesignKind[]).map((kind) => <button key={kind} aria-pressed={guideKind === kind} className={guideKind === kind ? "guide-kind is-active" : "guide-kind"} onClick={() => { setGuideKind(kind); setGuideTopic(includedGuideTopics(kind)[0] ?? "process"); }}>{kind === "app" ? "App" : kind}</button>)}
              </div>
              <div className="guide-list" role="group" aria-label="Guide topic">
                {topics.map((topic, index) => <button key={topic} aria-pressed={guideTopic === topic} className={guideTopic === topic ? "guide-list-item is-active" : "guide-list-item"} onClick={() => setGuideTopic(topic)}><span>{String(index + 1).padStart(2, "0")}</span>{topic.replaceAll("-", " ")}<Icon name="arrow-right" size={13} /></button>)}
              </div>
            </div>
            <div className="kit-content guide-content">
              <div className="prompt-preview-heading"><span>{kindSingular[guideKind]} · {guideTopic}</span><span>Local guide</span></div>
              <div className="kit-text-preview guide-text">{guideLoading ? <div className="preview-loading"><span className="spinner" />Loading guide…</div> : <pre>{guideText}</pre>}</div>
              {error && <div className="inline-error">{error}</div>}
              <div className="kit-content-actions"><button className="button-dark" disabled={!guideText} onClick={() => void onCopy(guideText, "Design guide")}><Icon name="copy" size={15} /> Copy guide</button><span>guides/{guideKind}/{guideTopic}.txt</span></div>
            </div>
          </div>
        )}

        {tab === "tools" && (
          <div className="tools-content">
            <div className="tools-intro"><span className="detail-type">CONSTRUCT DESIGN · MCP</span><h3>Four tools. One design workflow.</h3><p>Descriptions and input fields are read from the local MCP tool definition.</p></div>
            <div className="tool-grid">
              {mcpTools.map((tool, index) => {
                const inputs = Object.entries(tool.inputSchema.properties ?? {});
                return <article className="tool-card" key={tool.name}><div className="tool-card-top"><span className="tool-number">0{index + 1}</span><span className="tool-readonly">LOCAL METADATA</span></div><h4>{tool.name}</h4><p>{tool.description}</p><div className="tool-inputs"><span>Inputs</span>{inputs.map(([name, value]) => <span key={name} className="tool-input-chip">{name}{value.enum ? " · " + value.enum.length + " options" : ""}</span>)}</div><button className="tool-copy" onClick={() => void onCopy(JSON.stringify(tool.inputSchema, null, 2), tool.name + " schema")}><Icon name="copy" size={14} /> Copy input schema</button></article>;
              })}
            </div>
          </div>
        )}
      </section>
    </dialog>
  );
}

export default App;
