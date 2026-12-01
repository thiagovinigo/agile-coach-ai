# -*- coding: utf-8 -*-
"""
Motor Oficial Reutilizável de Vídeo-Aulas do Agile Coach AI (tools/videoaula_builder.py)
Suporta:
  1. Páginas de PDF (via PyMuPDF)
  2. Decks de Slides HTML (via Playwright 1920x1080)
  3. Cards Visuais Executivos gerados automaticamente a partir de Markdown/Tópicos (via Pillow)
Adiciona barra inferior de estúdio ("PARA GRAVAR"), sintetiza voz neural pt-BR (edge-tts)
e gera MP4 Full HD 1080p super leve para web/local + JSON de capítulos por minutagem.
"""

import os
import re
import sys
import json
import time
import shutil
import asyncio
import hashlib
import textwrap
import subprocess
from concurrent.futures import ThreadPoolExecutor

import fitz
import edge_tts
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tts_pronunciation import prepare_tts_text

FFMPEG = shutil.which("ffmpeg")
FFPROBE = shutil.which("ffprobe")


def clean_glyphs(text):
    """Removes emoji codepoints unsupported by standard Windows TrueType fonts so no '□' boxes appear."""
    if not text:
        return ""
    cleaned = re.sub(r"[\U00010000-\U0010ffff\u2600-\u27bf\ufe0f]", "", text)
    return re.sub(r"\s{2,}", " ", cleaned).strip()


def load_font(bold=False, size=24):
    candidates = (
        [r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"]
        if bold
        else [r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"]
    )
    for p in candidates:
        if os.path.exists(p):
            return ImageFont.truetype(p, size=size)
    return ImageFont.load_default()


FONT_TAG = load_font(bold=True, size=20)
FONT_TIP = load_font(bold=True, size=22)
FONT_META = load_font(bold=True, size=18)
FONT_CARD_BADGE = load_font(bold=True, size=21)
FONT_CARD_TITLE = load_font(bold=True, size=46)
FONT_CARD_SUB = load_font(bold=False, size=25)
FONT_CARD_NUM = load_font(bold=True, size=19)
FONT_CARD_BULLET_H = load_font(bold=True, size=26)
FONT_CARD_BULLET_B = load_font(bold=False, size=22)


def draw_card_slide(slide_cfg, accent_rgb, size=(1920, 976)):
    """Renders a crisp dark executive 16:9 slide for topics without an existing PDF/HTML slide."""
    W, H = size
    im = Image.new("RGB", (W, H), (8, 13, 26))
    draw = ImageDraw.Draw(im)

    # Top accent bar
    draw.rectangle([0, 0, W, 8], fill=accent_rgb)

    badge = clean_glyphs(slide_cfg.get("badge", "MÓDULO OFICIAL"))
    badge_w = max(300, int(draw.textlength(badge, font=FONT_CARD_BADGE)) + 44)
    draw.rounded_rectangle([80, 44, 80 + badge_w, 88], radius=8, fill=accent_rgb)
    draw.text((102, 52), badge, font=FONT_CARD_BADGE, fill=(255, 255, 255))

    title = clean_glyphs(slide_cfg.get("title", ""))
    draw.text((80, 108), title, font=FONT_CARD_TITLE, fill=(248, 250, 252))

    subtitle = clean_glyphs(slide_cfg.get("subtitle", ""))
    if subtitle:
        draw.text((80, 174), subtitle, font=FONT_CARD_SUB, fill=(148, 163, 184))

    bullets = slide_cfg.get("bullets", [])
    cols = 2 if len(bullets) > 2 else 1
    card_w = (W - 160 - (28 if cols == 2 else 0)) // cols
    start_y = 240
    row_h = 318 if len(bullets) <= 4 else 212

    for idx, b in enumerate(bullets[:6]):
        r = idx // cols
        c = idx % cols
        x0 = 80 + c * (card_w + 28)
        y0 = start_y + r * (row_h + 22)
        x1 = x0 + card_w
        y1 = y0 + row_h

        draw.rounded_rectangle([x0, y0, x1, y1], radius=16, fill=(15, 23, 42), outline=(42, 58, 92), width=2)
        draw.rectangle([x0, y0 + 18, x0 + 6, y1 - 18], fill=accent_rgb)

        # Clean numbered pill inside card
        num_str = f"{idx + 1:02d}"
        draw.rounded_rectangle([x0 + 26, y0 + 24, x0 + 70, y0 + 58], radius=7, fill=accent_rgb)
        draw.text((x0 + 36, y0 + 28), num_str, font=FONT_CARD_NUM, fill=(255, 255, 255))

        bh = clean_glyphs(b.get("heading", ""))
        bt = clean_glyphs(b.get("text", ""))
        draw.text((x0 + 84, y0 + 25), bh, font=FONT_CARD_BULLET_H, fill=(255, 255, 255))

        wrapped = textwrap.wrap(bt, width=54 if cols == 2 else 110)
        ty = y0 + 76
        for line in wrapped[:6]:
            draw.text((x0 + 28, ty), line, font=FONT_CARD_BULLET_B, fill=(203, 213, 225))
            ty += 34

    return im


def capture_html_slides(html_path, indices, tmp_dir):
    from playwright.sync_api import sync_playwright

    abs_url = "file:///" + os.path.abspath(html_path).replace("\\", "/")
    captured = {}
    missing = [i for i in indices if not os.path.exists(os.path.join(tmp_dir, f"raw_html_{i:03d}.png"))]
    if not missing:
        for i in indices:
            captured[i] = os.path.join(tmp_dir, f"raw_html_{i:03d}.png")
        return captured

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1920, "height": 1080})
        page.goto(abs_url)
        page.wait_for_timeout(400)
        page.add_style_tag(content=".notes-panel, aside.notes { display: none !important; }")

        for idx in missing:
            page.evaluate(
                """(targetIdx) => {
                    const slides = Array.from(document.querySelectorAll('.slide'));
                    slides.forEach((s, i) => s.classList.toggle('active', i === targetIdx));
                    const prog = document.getElementById('progress');
                    const cnt = document.getElementById('counter');
                    if (prog) prog.style.width = (((targetIdx + 1) / slides.length) * 100) + '%';
                    if (cnt) cnt.textContent = (targetIdx + 1) + ' / ' + slides.length;
                }""",
                idx,
            )
            page.wait_for_timeout(80)
            out_p = os.path.join(tmp_dir, f"raw_html_{idx:03d}.png")
            page.screenshot(path=out_p)
        browser.close()

    for i in indices:
        captured[i] = os.path.join(tmp_dir, f"raw_html_{i:03d}.png")
    return captured


def compose_studio_frame(raw_im, short_label, slide_num, total_slides, instructor, takeaway, accent_rgb, out_png):
    W, H = 1920, 1080
    BAR_H = 104
    STAGE_H = H - BAR_H

    max_w, max_h = 1920, STAGE_H
    scale = min(max_w / raw_im.width, max_h / raw_im.height)
    nw, nh = int(raw_im.width * scale), int(raw_im.height * scale)
    resized = raw_im.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGB", (W, H), (6, 10, 22))
    canvas.paste(resized, ((W - nw) // 2, (STAGE_H - nh) // 2))

    draw = ImageDraw.Draw(canvas)
    draw.rectangle([0, STAGE_H, W, H], fill=(12, 18, 34))
    draw.line([(0, STAGE_H), (W, STAGE_H)], fill=(40, 56, 88), width=2)

    pill_text = clean_glyphs(f"{short_label}  •  Slide {slide_num:02d}/{total_slides:02d}")
    pill_w = int(draw.textlength(pill_text, font=FONT_TAG)) + 34
    draw.rounded_rectangle([28, STAGE_H + 14, 28 + pill_w, STAGE_H + 46], radius=8, fill=accent_rgb)
    draw.text((45, STAGE_H + 17), pill_text, font=FONT_TAG, fill=(255, 255, 255))

    inst_text = "NARRAÇÃO NEURAL: " + clean_glyphs(instructor)
    inst_w = int(draw.textlength(inst_text, font=FONT_META))
    draw.text((W - inst_w - 32, STAGE_H + 18), inst_text, font=FONT_META, fill=(148, 163, 184))

    tip_str = "PARA GRAVAR:  " + clean_glyphs(takeaway)
    if len(tip_str) > 122:
        tip_str = tip_str[:119] + "..."
    draw.text((30, STAGE_H + 56), tip_str, font=FONT_TIP, fill=(248, 250, 252))

    prog_w = int((slide_num / total_slides) * W)
    draw.rectangle([0, H - 6, W, H], fill=(25, 35, 58))
    draw.rectangle([0, H - 6, prog_w, H], fill=accent_rgb)

    canvas.save(out_png, format="PNG")


async def synthesize_speeches(slides, default_voice, rate, tmp_dir):
    sem = asyncio.Semaphore(8)

    async def one(i, item):
        mp3_path = os.path.join(tmp_dir, f"speech_{i:03d}.mp3")
        voice = item.get("voice", default_voice)
        text = prepare_tts_text(item["speech"].strip(), voice)
        h = hashlib.md5((voice + "|" + rate + "|" + text).encode("utf-8")).hexdigest()[:10]
        stamp_path = os.path.join(tmp_dir, f"speech_{i:03d}.{h}.ok")
        if os.path.exists(mp3_path) and os.path.exists(stamp_path) and os.path.getsize(mp3_path) > 1500:
            return mp3_path

        async with sem:
            for attempt in range(4):
                try:
                    comm = edge_tts.Communicate(text, voice, rate=rate)
                    await comm.save(mp3_path)
                    if os.path.exists(mp3_path) and os.path.getsize(mp3_path) > 1000:
                        open(stamp_path, "w").close()
                        return mp3_path
                except Exception as exc:
                    if attempt == 3:
                        raise exc
                    await asyncio.sleep(1.2 * (attempt + 1))
        return mp3_path

    return await asyncio.gather(*(one(i, s) for i, s in enumerate(slides)))


def audio_duration(path):
    res = subprocess.run(
        [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", path],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(res.stdout.strip())


def encode_web_segment(args):
    frame_png, mp3_path, seg_mp4 = args
    dur = audio_duration(mp3_path) + 0.40
    cmd = [
        FFMPEG,
        "-y",
        "-loop",
        "1",
        "-framerate",
        "5",
        "-i",
        frame_png,
        "-i",
        mp3_path,
        "-af",
        "apad=pad_dur=0.40",
        "-t",
        f"{dur:.3f}",
        "-c:v",
        "libx264",
        "-tune",
        "stillimage",
        "-preset",
        "medium",
        "-crf",
        "28",
        "-pix_fmt",
        "yuv420p",
        "-r",
        "5",
        "-g",
        "150",
        "-c:a",
        "aac",
        "-b:a",
        "64k",
        "-ar",
        "44100",
        "-ac",
        "1",
        seg_mp4,
    ]
    subprocess.run(cmd, check=True, capture_output=True)
    return dur


def build_from_spec(spec_path):
    t0 = time.time()
    spec = json.load(open(spec_path, encoding="utf-8"))
    slides = spec["slides"]
    total = len(slides)
    accent = tuple(spec.get("accent_rgb", [37, 99, 235]))
    short_label = spec["short_label"]
    instructor = spec["instructor"]
    default_voice = spec.get("voice", "pt-BR-ThalitaMultilingualNeural")
    rate = spec.get("rate", "+6%")

    tmp_dir = spec.get("tmp_dir") or os.path.join("scratch", "videoaula_tmp_" + spec["id"])
    os.makedirs(tmp_dir, exist_ok=True)

    print(f"[1/4] Preparing {total} Full-HD frames for '{spec['title']}'...")
    html_groups = {}
    for s in slides:
        if s["source"]["type"] == "html_slide":
            hp = s["source"]["html"]
            html_groups.setdefault(hp, []).append(s["source"]["index"])

    html_cache = {}
    for hp, idxs in html_groups.items():
        sub_tmp = os.path.join(tmp_dir, "html_" + hashlib.md5(hp.encode()).hexdigest()[:8])
        os.makedirs(sub_tmp, exist_ok=True)
        html_cache[hp] = capture_html_slides(hp, idxs, sub_tmp)

    pdf_docs = {}
    frame_paths = []
    for i, s in enumerate(slides):
        src = s["source"]
        stype = src["type"]
        if stype == "html_slide":
            raw_im = Image.open(html_cache[src["html"]][src["index"]]).convert("RGB")
        elif stype == "pdf_page":
            pdf_p = src["pdf"]
            if pdf_p not in pdf_docs:
                pdf_docs[pdf_p] = fitz.open(pdf_p)
            pix = pdf_docs[pdf_p][src["page"]].get_pixmap(dpi=160)
            raw_im = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
        elif stype == "card_slide":
            raw_im = draw_card_slide(src, accent)
        else:
            raise ValueError(f"Unknown slide source type: {stype}")

        out_png = os.path.join(tmp_dir, f"studio_{i:03d}.png")
        compose_studio_frame(raw_im, short_label, i + 1, total, instructor, s["takeaway"], accent, out_png)
        frame_paths.append(out_png)

    print(f"[2/4] Synthesizing {total} neural voice narrations ({default_voice})...")
    mp3_paths = asyncio.run(synthesize_speeches(slides, default_voice, rate, tmp_dir))

    print(f"[3/4] Encoding {total} web-optimized Full-HD segments...")
    jobs = []
    seg_paths = []
    for i in range(total):
        seg_mp4 = os.path.join(tmp_dir, f"seg_web_{i:03d}.mp4")
        jobs.append((frame_paths[i], mp3_paths[i], seg_mp4))
        seg_paths.append(seg_mp4)

    with ThreadPoolExecutor(max_workers=6) as pool:
        durations = list(pool.map(encode_web_segment, jobs))

    out_mp4 = spec["output_mp4"]
    os.makedirs(os.path.dirname(os.path.abspath(out_mp4)), exist_ok=True)
    concat_txt = os.path.join(tmp_dir, "concat_web.txt")
    with open(concat_txt, "w", encoding="utf-8") as f:
        for sp in seg_paths:
            f.write(f"file '{os.path.abspath(sp).replace(chr(92), '/')}'\n")

    subprocess.run(
        [FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", concat_txt, "-c", "copy", "-movflags", "+faststart", out_mp4],
        check=True,
        capture_output=True,
    )

    chapters = []
    acc = 0.0
    for i, dur in enumerate(durations):
        chapters.append(
            {
                "slide": i + 1,
                "title": slides[i].get("chapter_title", f"Slide {i + 1}"),
                "start": round(acc, 2),
                "duration": round(dur, 2),
                "takeaway": slides[i]["takeaway"],
            }
        )
        acc += dur

    manifest = {
        "id": spec["id"],
        "title": spec["title"],
        "instructor": instructor,
        "videoUrl": out_mp4.replace("\\", "/"),
        "total_duration": round(acc, 2),
        "size_mb": round(os.path.getsize(out_mp4) / (1024 * 1024), 2),
        "chapters": chapters,
    }

    if spec.get("output_manifest"):
        os.makedirs(os.path.dirname(os.path.abspath(spec["output_manifest"])), exist_ok=True)
        with open(spec["output_manifest"], "w", encoding="utf-8") as f:
            json.dump(manifest, f, ensure_ascii=False, indent=2)

    print(
        f"[4/4] SUCCESS in {time.time() - t0:.1f}s! Video: {out_mp4} "
        f"({acc / 60:.1f} min, {manifest['size_mb']} MB)"
    )
    return manifest


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python tools/videoaula_builder.py <spec.json>")
        sys.exit(1)
    build_from_spec(sys.argv[1])
