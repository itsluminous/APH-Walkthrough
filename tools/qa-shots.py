#!/usr/bin/env python3
"""spec/85 item 1: the committed QA screenshot fixture every later round reuses.

Loads tools/qa-poses.json, launches a headless Playwright Chrome against a running
`npx vite preview` server, setPose()s to each of the 4 hard-coded poses, screenshots to
/tmp/aph_qa/<room>.png, and prints a luminance/RGB table against each pose's reference PNG in
Pictures/sample-website/ (HUD-cropped: the bottom-right minimap panel is excluded from both images
before stats are computed, since it carries no lighting signal and would skew the comparison).

Usage:
    npx vite preview --port 4187 &   # or: npm run build && npx vite preview --port 4187 &
    python3 tools/qa-shots.py [--port 4187]

Safety: this script starts no server and kills no process -- the caller owns the preview
server's lifecycle (start it, note its PID, kill that PID directly when done; never kill Chrome
by name -- see spec/85's own harness note). Playwright's own browser.close() cleans up the
headless Chrome instance this script launches.
"""
import argparse
import json
import os
import sys

from PIL import Image
import numpy as np
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POSES_PATH = os.path.join(ROOT, "tools", "qa-poses.json")
REF_DIR = os.path.join(ROOT, "Pictures", "sample-website")
OUT_DIR = "/tmp/aph_qa"

# Bottom-right HUD minimap panel occupies roughly the last 18% width x 22% height of the frame
# in both our screenshots and the reference PNGs (same aspect, same corner anchor) -- cropped out
# before computing stats so the comparison measures scene lighting/material, not HUD chrome.
HUD_CROP_FRAC = (0.18, 0.22)


def crop_hud(im):
    w, h = im.size
    cw, ch = int(w * (1 - HUD_CROP_FRAC[0])), int(h * (1 - HUD_CROP_FRAC[1]))
    # Simplest safe crop: drop the bottom-right corner by masking it out (fill with the image's
    # own mean so it doesn't bias the stats as a solid colour block), rather than cropping the
    # whole canvas to a smaller box, since both images are intentionally screenshotted at
    # different native resolutions and only the top-left majority region is meant to be compared.
    arr = np.array(im.convert("RGB")).astype(np.float64)
    mean = arr.mean(axis=(0, 1))
    arr[ch:, cw:] = mean
    return arr


def luminance(arr):
    # Rec. 601 luma approximation, consistent with spec/85's own prior-round numbers.
    return 0.299 * arr[..., 0] + 0.587 * arr[..., 1] + 0.114 * arr[..., 2]


def stats_for(arr):
    lum = luminance(arr)
    return {
        "mean": float(lum.mean()),
        "p95": float(np.percentile(lum, 95)),
        "pct_gt_240": float((lum > 240).mean() * 100),
        "rgb_mean": [float(arr[..., c].mean()) for c in range(3)],
    }


def compare(ours_path, ref_path):
    ours = crop_hud(Image.open(ours_path))
    ref = crop_hud(Image.open(ref_path))
    so, sr = stats_for(ours), stats_for(ref)
    d_mean_pct = (so["mean"] - sr["mean"]) / sr["mean"] * 100
    d_p95_pct = (so["p95"] - sr["p95"]) / sr["p95"] * 100
    d_pct240 = so["pct_gt_240"] - sr["pct_gt_240"]
    d_rgb = [so["rgb_mean"][c] - sr["rgb_mean"][c] for c in range(3)]
    max_rgb_d = max(abs(x) for x in d_rgb)
    verdict = "PASS" if (abs(d_mean_pct) <= 8 and abs(d_p95_pct) <= 10 and abs(d_pct240) <= 2 and max_rgb_d <= 8) else "FAIL"
    return {
        "ours_mean": so["mean"], "ref_mean": sr["mean"], "d_mean_pct": d_mean_pct,
        "d_p95_pct": d_p95_pct, "d_pct240": d_pct240, "d_rgb": d_rgb, "max_rgb_d": max_rgb_d,
        "verdict": verdict,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=4187)
    ap.add_argument("--base-url", default=None)
    args = ap.parse_args()
    base_url = args.base_url or f"http://localhost:{args.port}"

    os.makedirs(OUT_DIR, exist_ok=True)
    poses = json.load(open(POSES_PATH))["poses"]

    rows = []
    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel="chrome", headless=True,
            args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
        )
        ctx = browser.new_context(viewport={"width": 1280, "height": 800})
        page = ctx.new_page()
        console_errors = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: console_errors.append(str(e)))

        page.goto(base_url, wait_until="networkidle")
        page.evaluate("localStorage.clear()")
        page.reload(wait_until="networkidle")
        page.evaluate("document.getElementById('btnEnter').click()")
        page.wait_for_timeout(400)

        for name, pose in poses.items():
            page.evaluate(f"window.__walk3d.setPose({pose['x']}, {pose['y']}, {pose['yawDeg']})")
            page.wait_for_timeout(350)
            shot_path = os.path.join(OUT_DIR, f"{name}.png")
            page.screenshot(path=shot_path)
            room_bar = page.evaluate("document.getElementById('minimapRoomLabel')?.textContent || ''")
            ref_path = os.path.join(REF_DIR, pose["matches"])
            cmp = compare(shot_path, ref_path) if os.path.exists(ref_path) else None
            rows.append({"room": name, "shot": shot_path, "roomBar": room_bar, "cmp": cmp})

        browser.close()

    print(f"console/page errors: {len(console_errors)}")
    for e in console_errors[:10]:
        print(f"  ERROR: {e}")

    print("\n| room | HUD room-bar | ours mean | ref mean | Δmean% | Δp95% | Δ%>240 pt | max RGB Δch | verdict |")
    print("|---|---|---|---|---|---|---|---|---|")
    for r in rows:
        c = r["cmp"]
        if c is None:
            print(f"| {r['room']} | {r['roomBar']} | - | - | - | - | - | - | NO REF |")
            continue
        print(
            f"| {r['room']} | {r['roomBar']} | {c['ours_mean']:.1f} | {c['ref_mean']:.1f} | "
            f"{c['d_mean_pct']:+.1f}% | {c['d_p95_pct']:+.1f}% | {c['d_pct240']:+.2f} | "
            f"{c['max_rgb_d']:.1f} | {c['verdict']} |"
        )

    any_fail = any(r["cmp"] and r["cmp"]["verdict"] == "FAIL" for r in rows)
    sys.exit(1 if (any_fail or console_errors) else 0)


if __name__ == "__main__":
    main()
