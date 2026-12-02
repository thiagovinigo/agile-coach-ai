#!/usr/bin/env python3
"""
Miro REST API v2 Complete Board Extractor
Extracts board metadata, all items (frames, sticky notes, texts, shapes, cards,
app_cards, embeds, documents, images), connectors, spatial grouping, and
structured Markdown + JSON summary without ever persisting credentials.
"""
import argparse
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

API_BASE = "https://api.miro.com/v2"


def api_get(path_or_url: str, token: str, retries: int = 4) -> dict:
    url = path_or_url if path_or_url.startswith("http") else f"{API_BASE}{path_or_url}"
    headers = {
        "Authorization": f"Bearer {token}",
        "Accept": "application/json",
        "User-Agent": "AgileCoachAI-MiroDocumenter/1.0",
    }
    for attempt in range(retries):
        req = urllib.request.Request(url, headers=headers, method="GET")
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            body = ""
            try:
                body = e.read().decode("utf-8", errors="replace")
            except Exception:
                pass
            if e.code == 429 and attempt < retries - 1:
                wait = int(e.headers.get("Retry-After", str(2 ** (attempt + 1))))
                print(f"[429] Rate limited, waiting {wait}s...", file=sys.stderr)
                time.sleep(wait)
                continue
            if e.code >= 500 and attempt < retries - 1:
                time.sleep(2 ** attempt)
                continue
            raise RuntimeError(f"HTTP {e.code} on {url}: {body[:400]}") from e
        except urllib.error.URLError as e:
            if attempt < retries - 1:
                time.sleep(2 ** attempt)
                continue
            raise
    raise RuntimeError(f"Failed after {retries} retries: {url}")


def paginate(endpoint: str, token: str, label: str = "items") -> list:
    results = []
    cursor = None
    page = 0
    while True:
        page += 1
        sep = "&" if "?" in endpoint else "?"
        url = f"{endpoint}{sep}limit=50" + (f"&cursor={urllib.parse.quote(cursor)}" if cursor else "")
        data = api_get(url, token)
        batch = data.get("data", [])
        results.extend(batch)
        if page == 1 or page % 5 == 0:
            print(f"[{label}] page {page} -> total {len(results)}...", flush=True)
        cursor = data.get("cursor")
        if not cursor:
            next_link = (data.get("links") or {}).get("next")
            if next_link and "cursor=" in next_link:
                qs = urllib.parse.parse_qs(urllib.parse.urlparse(next_link).query)
                cursor = (qs.get("cursor") or [None])[0]
        if not cursor or not batch:
            break
    print(f"[{label}] DONE -> {len(results)} total.", flush=True)
    return results


def html_to_clean_text(raw: str) -> str:
    if not raw:
        return ""
    s = str(raw)
    # Preserve links as Markdown [text](href)
    s = re.sub(
        r'<a[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>',
        lambda m: f"[{re.sub(r'<[^>]+>', '', m.group(2)).strip() or m.group(1)}]({m.group(1)})",
        s,
        flags=re.IGNORECASE | re.DOTALL,
    )
    s = re.sub(r"</?(p|div|br|li|tr|h[1-6])[^>]*>", "\n", s, flags=re.IGNORECASE)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s)
    lines = [re.sub(r"[ \t]+", " ", ln).strip() for ln in s.splitlines()]
    lines = [ln for ln in lines if ln]
    return "\n".join(lines)


def extract_item_summary(item: dict) -> dict:
    itype = item.get("type", "unknown")
    data = item.get("data") or {}
    pos = item.get("position") or {}
    geom = item.get("geometry") or {}
    parent = item.get("parent") or {}

    title = html_to_clean_text(data.get("title", ""))
    content = html_to_clean_text(data.get("content", ""))
    desc = html_to_clean_text(data.get("description", ""))
    url = data.get("url") or data.get("documentUrl") or data.get("imageUrl") or ""

    # App card fields
    fields = []
    for f in data.get("fields") or []:
        fv = html_to_clean_text(f.get("value", ""))
        if fv:
            fields.append(fv)

    text_parts = [p for p in [title, content, desc, " | ".join(fields)] if p]
    # Deduplicate identical title/content
    dedup = []
    for p in text_parts:
        if p not in dedup:
            dedup.append(p)

    return {
        "id": item.get("id"),
        "type": itype,
        "parent_id": parent.get("id"),
        "x": pos.get("x"),
        "y": pos.get("y"),
        "w": geom.get("width"),
        "h": geom.get("height"),
        "title": title,
        "text": "\n".join(dedup),
        "url": url,
        "style": item.get("style") or {},
    }


def main():
    parser = argparse.ArgumentParser(description="Extract complete Miro board via REST API v2")
    parser.add_argument("--board-id", required=True, help="Miro board ID (e.g. uXjVPi2n1KI=)")
    parser.add_argument("--token", default=os.environ.get("MIRO_ACCESS_TOKEN", ""), help="Miro OAuth access token")
    parser.add_argument("--out-dir", required=True, help="Output directory for JSON dump and summary")
    args = parser.parse_args()

    token = args.token.strip()
    if not token:
        print("ERROR: Missing Miro access token (pass --token or set MIRO_ACCESS_TOKEN).", file=sys.stderr)
        sys.exit(2)

    board_id = urllib.parse.quote(args.board_id, safe="=")
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    print(f"Fetching board metadata for {args.board_id}...", flush=True)
    board = api_get(f"/boards/{board_id}", token)
    print(f"Board: {board.get('name')} | ID: {board.get('id')}", flush=True)

    items = paginate(f"/boards/{board_id}/items", token, label="items")
    try:
        connectors = paginate(f"/boards/{board_id}/connectors", token, label="connectors")
    except Exception as e:
        print(f"[connectors] skipped/warning: {e}", file=sys.stderr)
        connectors = []

    # Save raw dump
    raw_path = out_dir / "miro_raw_dump.json"
    with open(raw_path, "w", encoding="utf-8") as f:
        json.dump({"board": board, "items": items, "connectors": connectors}, f, ensure_ascii=False, indent=2)

    # Summarize items & group by frame
    summaries = [extract_item_summary(it) for it in items]
    by_type = {}
    frames = {}
    children_by_frame = {}
    loose_items = []

    for s in summaries:
        by_type[s["type"]] = by_type.get(s["type"], 0) + 1
        if s["type"] == "frame":
            frames[s["id"]] = s
            children_by_frame.setdefault(s["id"], [])

    # Assign items to frames (direct parent first, then spatial bounding-box fallback)
    frame_boxes = []
    for fid, fr in frames.items():
        if fr["x"] is not None and fr["y"] is not None and fr["w"] and fr["h"]:
            frame_boxes.append((
                fid,
                fr["x"] - fr["w"] / 2,
                fr["x"] + fr["w"] / 2,
                fr["y"] - fr["h"] / 2,
                fr["y"] + fr["h"] / 2,
                fr["w"] * fr["h"],
            ))
    # Sort smallest frames first so nested items match the tightest frame
    frame_boxes.sort(key=lambda b: b[5])

    for s in summaries:
        if s["type"] == "frame":
            continue
        pid = s["parent_id"]
        if pid and pid in frames:
            children_by_frame[pid].append(s)
            continue
        matched = None
        if s["x"] is not None and s["y"] is not None:
            for fid, x0, x1, y0, y1, _ in frame_boxes:
                if x0 <= s["x"] <= x1 and y0 <= s["y"] <= y1:
                    matched = fid
                    break
        if matched:
            children_by_frame[matched].append(s)
        else:
            loose_items.append(s)

    # Sort frames spatially (top-to-bottom bands, then left-to-right)
    sorted_frames = sorted(
        frames.values(),
        key=lambda fr: (round((fr["y"] or 0) / 2500), fr["x"] or 0, fr["y"] or 0),
    )

    structured = {
        "board_name": board.get("name"),
        "board_id": board.get("id"),
        "description": board.get("description", ""),
        "counts_by_type": by_type,
        "total_items": len(items),
        "total_connectors": len(connectors),
        "total_frames": len(frames),
        "loose_items_count": len(loose_items),
        "frames": [
            {
                "id": fr["id"],
                "title": fr["title"] or "(Sem título)",
                "x": fr["x"],
                "y": fr["y"],
                "w": fr["w"],
                "h": fr["h"],
                "items": sorted(
                    children_by_frame.get(fr["id"], []),
                    key=lambda c: ((c["y"] or 0), (c["x"] or 0)),
                ),
            }
            for fr in sorted_frames
        ],
        "loose_items": sorted(loose_items, key=lambda c: (round((c["y"] or 0) / 1500), c["x"] or 0, c["y"] or 0)),
    }

    struct_path = out_dir / "miro_structured.json"
    with open(struct_path, "w", encoding="utf-8") as f:
        json.dump(structured, f, ensure_ascii=False, indent=2)

    print("\n=== EXTRACTION SUMMARY ===")
    print(f"Board: {structured['board_name']}")
    print(f"Total items: {structured['total_items']} | Connectors: {structured['total_connectors']}")
    print("Counts by type:", json.dumps(by_type, ensure_ascii=False))
    print(f"Frames: {len(frames)} | Loose items: {len(loose_items)}")
    print(f"Saved: {raw_path}")
    print(f"Saved: {struct_path}")


if __name__ == "__main__":
    main()
