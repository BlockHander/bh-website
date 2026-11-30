#!/usr/bin/env python3
"""Fetch Construct Design's catalog, source files, prompts, and guides.

The endpoint is supplied at runtime through CONSTRUCT_DESIGN_MCP_URL so the
access key is never written into this script or the downloaded metadata.
"""

from __future__ import annotations

import concurrent.futures
import hashlib
import json
import os
import re
import sys
import threading
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
MAX_WORKERS = 8
TIMEOUT_SECONDS = 45
RPC_LOCK = threading.Lock()
RPC_ID = 0
SECRET_RE = re.compile(r'([?&]key=)[^&"\\\s]+', re.IGNORECASE)
HOST_ALLOWLIST = {"www.tobiadonadon.com"}
GUIDE_TOPICS = [
    "process",
    "reference",
    "slop",
    "copy",
    "type",
    "color",
    "imagery",
    "layout",
    "motion",
    "phone",
    "platforms",
    "swiftui",
    "android",
    "paywall",
    "library",
    "review",
]
GUIDE_KINDS = ["component", "website", "app"]


def clean(value):
    if isinstance(value, str):
        return SECRET_RE.sub(r"\1[REDACTED]", value)
    if isinstance(value, list):
        return [clean(item) for item in value]
    if isinstance(value, dict):
        return {key: clean(item) for key, item in value.items()}
    return value


def next_rpc_id():
    global RPC_ID
    with RPC_LOCK:
        RPC_ID += 1
        return RPC_ID


def request_bytes(url, body=None, headers=None, retries=4):
    parsed = urlparse(url)
    if parsed.scheme != "https" or parsed.hostname not in HOST_ALLOWLIST:
        raise ValueError(f"Refusing URL outside the Construct Design host: {parsed.hostname}")

    for attempt in range(retries):
        req_headers = {"Accept": "application/json, text/event-stream"}
        req_headers.update(headers or {})
        request = Request(url, data=body, headers=req_headers, method="POST" if body is not None else "GET")
        try:
            with urlopen(request, timeout=TIMEOUT_SECONDS) as response:
                return response.read()
        except HTTPError as exc:
            if exc.code in (429, 500, 502, 503, 504) and attempt + 1 < retries:
                time.sleep(min(2 ** attempt, 8))
                continue
            raise RuntimeError(f"HTTP {exc.code} for {parsed.path}") from exc
        except (URLError, TimeoutError) as exc:
            if attempt + 1 < retries:
                time.sleep(min(2 ** attempt, 8))
                continue
            raise RuntimeError(f"Network error for {parsed.path}: {exc}") from exc
    raise RuntimeError(f"Request failed after retries: {parsed.path}")


def rpc(endpoint, method, params=None, notification=False):
    payload = {"jsonrpc": "2.0", "method": method}
    if not notification:
        payload["id"] = next_rpc_id()
    if params is not None:
        payload["params"] = params
    body = json.dumps(payload).encode("utf-8")
    response = request_bytes(
        endpoint,
        body,
        {
            "Content-Type": "application/json",
            "MCP-Protocol-Version": "2025-03-26",
        },
    )
    if not response:
        return {}
    result = json.loads(response.decode("utf-8"))
    if "error" in result:
        raise RuntimeError(f"MCP {method} error: {result['error']}")
    return result.get("result", {})


def tool(endpoint, name, arguments):
    result = rpc(endpoint, "tools/call", {"name": name, "arguments": arguments})
    if result.get("isError"):
        message = "\n".join(block.get("text", "") for block in result.get("content", []))
        raise RuntimeError(message or f"Tool {name} failed")
    return result


def safe_output_path(relative):
    path = (ROOT / relative).resolve()
    if path != ROOT and ROOT not in path.parents:
        raise ValueError(f"Refusing output path outside library folder: {relative}")
    path.parent.mkdir(parents=True, exist_ok=True)
    return path


def write_bytes(relative, data):
    path = safe_output_path(relative)
    path.write_bytes(data)
    return {
        "path": str(path.relative_to(ROOT)),
        "bytes": len(data),
        "sha256": hashlib.sha256(data).hexdigest(),
    }


def write_text(relative, content):
    data = content.encode("utf-8")
    return write_bytes(relative, data)


def download_url(url, relative):
    data = request_bytes(url)
    return write_bytes(relative, data)


def content_text(result):
    return "\n\n".join(block.get("text", "") for block in result.get("content", []) if block.get("text"))


def extract_catalog(result):
    text = content_text(result)
    items = []
    kind_names = {"Websites": "website", "App screens": "app", "Components": "component"}
    heading = re.compile(r"\*\*(.*?)\*\*\s+\((\d+)\):\s*(.*)")
    for line in text.splitlines():
        match = heading.search(line)
        if not match:
            continue
        label, count_text, listing = match.groups()
        if " · " not in label:
            continue
        group, category = label.split(" · ", 1)
        kind = kind_names.get(group)
        if not kind:
            continue
        slugs = re.findall(r"`([^`]+)`", listing)
        if len(slugs) != int(count_text):
            raise RuntimeError(f"Catalog count mismatch for {label}: expected {count_text}, found {len(slugs)}")
        items.extend({"slug": slug, "kind": kind, "category": category} for slug in slugs)
    total = result.get("structuredContent", {}).get("total")
    if not items:
        raise RuntimeError("Could not parse any designs from search_designs")
    if total is not None and len(items) != total:
        raise RuntimeError(f"Catalog returned {len(items)} entries but reported {total}")
    if len({item["slug"] for item in items}) != len(items):
        raise RuntimeError("Catalog contains duplicate slugs")
    return items, text


def extract_messages(result):
    lines = []
    for message in result.get("messages", []):
        role = message.get("role", "assistant")
        lines.append(f"[{role}]")
        content = message.get("content", "")
        if isinstance(content, str):
            lines.append(content)
        elif isinstance(content, list):
            lines.extend(part.get("text", json.dumps(part, ensure_ascii=False)) for part in content)
        else:
            lines.append(json.dumps(content, ensure_ascii=False, indent=2))
        lines.append("")
    return "\n".join(lines).strip() + "\n"


def existing_design(item):
    slug = item["slug"]
    kind = item["kind"]
    safe_slug = re.sub(r"[^a-z0-9-]", "", slug.lower())
    details_path = ROOT / f"details/{kind}/{safe_slug}.json"
    if not details_path.is_file():
        return None
    try:
        stored = json.loads(details_path.read_text(encoding="utf-8"))
        info = stored["design"]
        extension = Path(info.get("file", "")).suffix or ".tsx"
        code_path = ROOT / f"code/{kind}/{safe_slug}{extension}"
        prompt_path = ROOT / f"prompts/designs/{kind}/{safe_slug}.txt" if info.get("prompt") else None
        asset_paths = [ROOT / "assets" / (asset.get("saveTo", "").lstrip("/")) for asset in info.get("assets", [])]
        expected = [code_path, *asset_paths]
        if prompt_path:
            expected.append(prompt_path)
        if not all(path.is_file() for path in expected):
            return None
        def file_info(path):
            data = path.read_bytes()
            return {"path": str(path.relative_to(ROOT)), "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}
        code_record = file_info(code_path)
        return {
            **item,
            "title": info.get("title"),
            "codePath": code_record["path"],
            "codeBytes": code_record["bytes"],
            "codeSha256": code_record["sha256"],
            "promptPath": str(prompt_path.relative_to(ROOT)) if prompt_path else None,
            "promptBytes": prompt_path.stat().st_size if prompt_path else None,
            "detailsPath": str(details_path.relative_to(ROOT)),
            "assetPaths": [str(path.relative_to(ROOT)) for path in asset_paths],
            "assetsBytes": sum(path.stat().st_size for path in asset_paths),
        }
    except (KeyError, OSError, ValueError, json.JSONDecodeError):
        return None


def fetch_design(endpoint, item):
    slug = item["slug"]
    complete = existing_design(item)
    if complete:
        return complete
    result = tool(endpoint, "get_design", {"slug": slug, "what": "design"})
    info = result.get("structuredContent") or {}
    if not info:
        raise RuntimeError("get_design returned no structured design metadata")

    safe_slug = re.sub(r"[^a-z0-9-]", "", slug.lower())
    kind = item["kind"]
    detail_text = clean(content_text(result))
    detail_data = clean({
        "catalog": item,
        "design": info,
        "instructions": detail_text,
    })
    details_path = f"details/{kind}/{safe_slug}.json"
    detail_record = write_text(details_path, json.dumps(detail_data, ensure_ascii=False, indent=2) + "\n")

    source_path = info.get("file", "")
    extension = Path(source_path).suffix or ".tsx"
    code_path = f"code/{kind}/{safe_slug}{extension}"
    code_record = None
    code_url = info.get("codeUrl")
    if code_url:
        code_record = download_url(code_url, code_path)

    prompt_path = None
    prompt_record = None
    prompt_url = info.get("promptUrl") if info.get("prompt") else None
    if prompt_url:
        prompt_path = f"prompts/designs/{kind}/{safe_slug}.txt"
        prompt_bytes = request_bytes(prompt_url)
        prompt_record = write_bytes(prompt_path, prompt_bytes)

    downloaded_assets = []
    for asset in info.get("assets", []):
        asset_url = asset.get("url")
        save_to = asset.get("saveTo") or Path(urlparse(asset_url or "").path).name
        if not asset_url or not save_to:
            continue
        save_to = save_to.lstrip("/")
        asset_path = f"assets/{save_to}"
        downloaded_assets.append(download_url(asset_url, asset_path))

    return {
        **item,
        "title": info.get("title"),
        "codePath": code_record["path"] if code_record else None,
        "codeBytes": code_record["bytes"] if code_record else None,
        "codeSha256": code_record["sha256"] if code_record else None,
        "promptPath": prompt_record["path"] if prompt_record else None,
        "promptBytes": prompt_record["bytes"] if prompt_record else None,
        "detailsPath": detail_record["path"],
        "assetPaths": [record["path"] for record in downloaded_assets],
        "assetsBytes": sum(record["bytes"] for record in downloaded_assets),
    }


def fetch_library(endpoint, shard_index=0, shard_count=1):
    init = rpc(endpoint, "initialize", {
        "protocolVersion": "2025-03-26",
        "capabilities": {},
        "clientInfo": {"name": "construct-design-library-fetcher", "version": "1.0"},
    })
    rpc(endpoint, "notifications/initialized", notification=True)
    tools_result = rpc(endpoint, "tools/list", {})
    prompts_result = rpc(endpoint, "prompts/list", {})
    catalog_result = tool(endpoint, "search_designs", {"limit": 30})
    items, catalog_text = extract_catalog(catalog_result)

    workflow_paths = []
    prompt_errors = []
    guide_results = []
    if shard_index == 0:
        for relative, value in [
            ("mcp/server.json", clean({"serverInfo": init.get("serverInfo"), "instructions": init.get("instructions"), "capabilities": init.get("capabilities")})),
            ("mcp/tools.json", clean(tools_result)),
            ("mcp/prompts.json", clean(prompts_result)),
            ("catalog/catalog.txt", catalog_text),
        ]:
            if isinstance(value, str):
                write_text(relative, value + ("" if value.endswith("\n") else "\n"))
            else:
                write_text(relative, json.dumps(value, ensure_ascii=False, indent=2) + "\n")
        planned_categories = {}
        for item in items:
            category = f"{item['kind']} / {item['category']}"
            planned_categories[category] = planned_categories.get(category, 0) + 1
        write_text("catalog/catalog.json", json.dumps({"designs": items, "categories": planned_categories}, ensure_ascii=False, indent=2) + "\n")

        taste = tool(endpoint, "design_taste", {})
        write_text("guides/design-taste-atlas.txt", clean(content_text(taste)) + "\n")

        prompt_items = prompts_result.get("prompts", [])
        for index, prompt in enumerate(prompt_items, start=1):
            name = prompt.get("name")
            if not name:
                continue
            try:
                detail = rpc(endpoint, "prompts/get", {"name": name, "arguments": {}})
                prompt_content = extract_messages(detail)
                path = f"prompts/workflows/{name}.txt"
                write_text(path, clean(prompt_content))
                workflow_paths.append(path)
            except Exception as exc:  # retain the rest of the catalog if one prompt changes
                prompt_errors.append({"name": name, "error": str(exc)})
            print(f"Workflow prompts {index}/{len(prompt_items)}", flush=True)

        guide_tasks = [(kind, topic) for kind in GUIDE_KINDS for topic in GUIDE_TOPICS]
        with concurrent.futures.ThreadPoolExecutor(max_workers=MAX_WORKERS) as pool:
            futures = {
                pool.submit(tool, endpoint, "design_guide", {"kind": kind, "topic": topic}): (kind, topic)
                for kind, topic in guide_tasks
            }
            for index, future in enumerate(concurrent.futures.as_completed(futures), start=1):
                kind, topic = futures[future]
                try:
                    result = future.result()
                    text = content_text(result)
                    if result.get("isError") or not text:
                        guide_results.append({"kind": kind, "topic": topic, "available": False, "error": text[:500]})
                    else:
                        path = f"guides/{kind}/{topic}.txt"
                        write_text(path, clean(text) + "\n")
                        guide_results.append({"kind": kind, "topic": topic, "available": True, "path": path})
                except Exception as exc:
                    guide_results.append({"kind": kind, "topic": topic, "available": False, "error": str(exc)})
                if index % 8 == 0 or index == len(guide_tasks):
                    print(f"Design guides {index}/{len(guide_tasks)}", flush=True)

    category_counts = {}
    for item in items:
        key = f"{item['kind']} / {item['category']}"
        category_counts[key] = category_counts.get(key, 0) + 1

    manifest_items = []
    failures = []
    items = items[shard_index::shard_count]
    print(f"Worker {shard_index + 1}/{shard_count}: downloading {len(items)} designs...", flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=MAX_WORKERS) as pool:
        futures = {pool.submit(fetch_design, endpoint, item): item for item in items}
        for index, future in enumerate(concurrent.futures.as_completed(futures), start=1):
            item = futures[future]
            try:
                manifest_items.append(future.result())
            except Exception as exc:
                failures.append({**item, "error": str(exc)})
            if index % 10 == 0 or index == len(items):
                print(f"Designs {index}/{len(items)} fetched; failures: {len(failures)}", flush=True)

    manifest_items.sort(key=lambda item: (item["kind"], item["category"], item["slug"]))
    manifest = {
        "source": "Construct Design MCP",
        "shard": {"index": shard_index, "count": shard_count},
        "fetchedAtUtc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "totals": {
            "designs": len(items),
            "components": sum(item["kind"] == "component" for item in items),
            "websites": sum(item["kind"] == "website" for item in items),
            "appScreens": sum(item["kind"] == "app" for item in items),
            "designPrompts": sum(bool(item.get("promptPath")) for item in manifest_items),
            "workflowPrompts": len(workflow_paths),
            "availableGuides": sum(row.get("available", False) for row in guide_results),
            "guideAttempts": len(guide_results),
            "failures": len(failures),
        },
        "categories": category_counts,
        "designs": manifest_items,
        "failures": failures,
        "workflowPromptPaths": workflow_paths,
        "workflowPromptErrors": prompt_errors,
        "guides": guide_results,
        "note": "Components have usage/design notes but no separate rebuild prompt in this MCP. Website and app designs have per-design prompts.",
    }
    manifest_name = "manifest.json" if shard_count == 1 else f"manifest-shard-{shard_index + 1}-of-{shard_count}.json"
    write_text(manifest_name, json.dumps(clean(manifest), ensure_ascii=False, indent=2) + "\n")
    if shard_count == 1:
        write_text("catalog/catalog.json", json.dumps({"designs": manifest_items, "categories": category_counts}, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps(manifest["totals"], indent=2), flush=True)
    return manifest


def finalize_shards(shard_count):
    manifests = []
    for index in range(shard_count):
        path = ROOT / f"manifest-shard-{index + 1}-of-{shard_count}.json"
        if not path.is_file():
            raise RuntimeError(f"Missing worker manifest: {path.name}")
        manifests.append(json.loads(path.read_text(encoding="utf-8")))
    designs = [design for manifest in manifests for design in manifest.get("designs", [])]
    failures = [failure for manifest in manifests for failure in manifest.get("failures", [])]
    designs.sort(key=lambda item: (item["kind"], item["category"], item["slug"]))
    category_counts = {}
    for item in designs:
        key = f"{item['kind']} / {item['category']}"
        category_counts[key] = category_counts.get(key, 0) + 1
    workflow_paths = manifests[0].get("workflowPromptPaths", [])
    guides = manifests[0].get("guides", [])
    totals = {
        "designs": len(designs),
        "components": sum(item["kind"] == "component" for item in designs),
        "websites": sum(item["kind"] == "website" for item in designs),
        "appScreens": sum(item["kind"] == "app" for item in designs),
        "designPrompts": sum(bool(item.get("promptPath")) for item in designs),
        "workflowPrompts": len(workflow_paths),
        "availableGuides": sum(row.get("available", False) for row in guides),
        "guideAttempts": len(guides),
        "failures": len(failures),
    }
    manifest = {
        "source": "Construct Design MCP",
        "fetchedAtUtc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "totals": totals,
        "categories": category_counts,
        "designs": designs,
        "failures": failures,
        "workflowPromptPaths": workflow_paths,
        "guides": guides,
        "note": "Components have usage/design notes but no separate rebuild prompt in this MCP. Website and app designs have per-design prompts.",
    }
    write_text("catalog/catalog.json", json.dumps({"designs": designs, "categories": category_counts}, ensure_ascii=False, indent=2) + "\n")
    write_text("manifest.json", json.dumps(clean(manifest), ensure_ascii=False, indent=2) + "\n")
    print(json.dumps(totals, indent=2), flush=True)
    return manifest


def main():
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--shard-index", type=int, default=0, help="Zero-based worker partition index")
    parser.add_argument("--shard-count", type=int, default=1, help="Total worker partitions")
    parser.add_argument("--finalize", action="store_true", help="Merge completed shard manifests into manifest.json")
    args = parser.parse_args()
    if args.finalize:
        finalize_shards(args.shard_count)
        return 0
    if args.shard_count < 1 or args.shard_index < 0 or args.shard_index >= args.shard_count:
        parser.error("shard index must be between zero and shard-count minus one")
    endpoint = os.environ.get("CONSTRUCT_DESIGN_MCP_URL", "").strip()
    if not endpoint:
        print("Set CONSTRUCT_DESIGN_MCP_URL to the authenticated MCP endpoint URL.", file=sys.stderr)
        return 2
    fetch_library(endpoint, args.shard_index, args.shard_count)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
