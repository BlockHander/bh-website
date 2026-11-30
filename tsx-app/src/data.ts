import catalog from "../construct-design-library/catalog/catalog.json";
import promptDirectory from "../construct-design-library/mcp/prompts.json";
import toolDirectory from "../construct-design-library/mcp/tools.json";

export type DesignKind = "component" | "website" | "app";
export type LibraryKind = "all" | DesignKind;

export type Design = {
  slug: string;
  kind: DesignKind;
  category: string;
  title: string;
  codePath: string;
  codeBytes: number;
  codeSha256: string;
  promptPath: string | null;
  promptBytes: number | null;
  detailsPath: string;
  assetPaths: string[];
  assetsBytes: number;
};

export type DesignDetail = {
  catalog: { slug: string; kind: DesignKind; category: string };
  design: {
    slug: string;
    title: string;
    kind: DesignKind;
    component?: string;
    file?: string;
    assets?: Array<{ url: string; saveTo: string }>;
    inline?: boolean;
    characters?: number;
    parts?: number;
    prompt?: boolean;
    lessons?: string[];
    tastes?: string[];
    preview?: string;
  };
  instructions: string;
};

export type WorkflowPrompt = {
  name: string;
  title: string;
  description: string;
  arguments: Array<{ name: string; description: string; required: boolean }>;
};

export type McpTool = {
  name: string;
  title: string;
  description: string;
  inputSchema: {
    type: string;
    properties?: Record<string, { type?: string; enum?: string[]; description?: string }>;
    required?: string[];
  };
};

const codeTextLoaders = import.meta.glob<string>("../construct-design-library/code/**/*.tsx", {
  query: "?raw",
  import: "default",
});
const previewLoaders = import.meta.glob("../construct-design-library/code/**/*.tsx");
const detailLoaders = import.meta.glob<DesignDetail>("../construct-design-library/details/**/*.json");
const promptLoaders = import.meta.glob<string>("../construct-design-library/prompts/**/*.txt", {
  query: "?raw",
  import: "default",
});
const guideLoaders = import.meta.glob<string>("../construct-design-library/guides/**/*.txt", {
  query: "?raw",
  import: "default",
});

export const designs = catalog.designs as Design[];
export const workflowPrompts = promptDirectory.prompts as WorkflowPrompt[];
export const mcpTools = toolDirectory.tools as unknown as McpTool[];

export const kindCounts: Record<LibraryKind, number> = {
  all: designs.length,
  component: designs.filter((design) => design.kind === "component").length,
  website: designs.filter((design) => design.kind === "website").length,
  app: designs.filter((design) => design.kind === "app").length,
};

export const promptCount = designs.filter((design) => design.promptPath).length;

function assetKey(path: string) {
  return "../construct-design-library/" + path;
}

export function getDesign(slug: string | null | undefined) {
  return designs.find((design) => design.slug === slug) ?? null;
}

export function getDesignSummary(detail: DesignDetail | null) {
  if (!detail) return "";
  const body = detail.instructions
    .replace(/^#[^\n]*\n+/, "")
    .split(/\n\n(?:Preview:|## Install|## Use it)/)[0]
    .trim();
  return body;
}

export function getLocalImage(path: string) {
  const relativePath = path.replace(/^assets\/public\//, "").replace(/^\/+/, "");
  return import.meta.env.BASE_URL + relativePath;
}

export async function loadCode(design: Design) {
  const loader = codeTextLoaders[assetKey(design.codePath)];
  if (!loader) throw new Error("The local TSX source is missing.");
  return loader();
}

export async function loadPreview(design: Design) {
  const loader = previewLoaders[assetKey(design.codePath)];
  if (!loader) throw new Error("The local TSX preview is missing.");
  return loader();
}

export async function loadDetail(design: Design) {
  const loader = detailLoaders[assetKey(design.detailsPath)];
  if (!loader) throw new Error("The local design notes are missing.");
  const module = await loader() as unknown as { default: DesignDetail };
  return module.default;
}

export async function loadPrompt(path: string) {
  const loader = promptLoaders[assetKey(path)];
  if (!loader) throw new Error("The local prompt is missing.");
  return loader();
}

export async function loadWorkflowPrompt(name: string) {
  return loadPrompt("prompts/workflows/" + name + ".txt");
}

export async function loadGuide(kind: DesignKind, topic: string) {
  const loader = guideLoaders["../construct-design-library/guides/" + kind + "/" + topic + ".txt"];
  if (!loader) throw new Error("That guide is not included in the local snapshot.");
  return loader();
}

export function includedGuideTopics(kind: DesignKind) {
  return Object.keys(guideLoaders)
    .filter((path) => path.startsWith("../construct-design-library/guides/" + kind + "/"))
    .map((path) => path.split("/").at(-1)?.replace(/\.txt$/, "") ?? "")
    .sort();
}

export function parsePromptText(source: string) {
  const marker = source.indexOf("\n");
  const body = marker >= 0 ? source.slice(marker + 1).trim() : source.trim();
  try {
    const parsed = JSON.parse(body) as { text?: string };
    return parsed.text ?? source;
  } catch {
    return source;
  }
}
