# /// script
# requires-python = ">=3.10"
# dependencies = ["pillow>=10", "zxing-cpp>=2.2"]
# ///
"""批量识别本地图片中的二维码链接，并以 Markdown 输出到控制台。"""

import argparse
import sys
from pathlib import Path

import zxingcpp
from PIL import Image, ImageOps

EXTS = {".png", ".jpg", ".jpeg", ".webp", ".bmp"}


def decode(path: Path) -> str:
    with Image.open(path) as raw:
        im = ImageOps.exif_transpose(raw).convert("RGB")
    w, h = im.size
    crops = [im, im.crop((round(w * .14), round(h * .14), round(w * .86), round(h * .86)))]
    if max(w, h) < 1800:
        crops.append(im.resize((w * 2, h * 2)))
    for img in crops:
        for item in zxingcpp.read_barcodes(
            img,
            formats=zxingcpp.BarcodeFormat.QRCode,
            try_rotate=True,
            try_invert=True,
            try_downscale=True,
        ):
            if item.text.strip():
                return item.text.strip()
    return ""


def main() -> int:
    ap = argparse.ArgumentParser(description="识别本地图片中的二维码，输出 Markdown 供手动整理")
    ap.add_argument("--path", required=True, help="二维码图片或图片目录的绝对路径")
    args = ap.parse_args()
    root = Path(args.path).expanduser()
    if not root.is_absolute():
        ap.error("--path 必须是绝对路径")
    files = [root] if root.is_file() else sorted(p for p in root.iterdir() if p.is_file() and p.suffix.lower() in EXTS)
    if not files:
        ap.error("未找到可识别的图片文件")
    failed = 0
    for file in files:
        url = decode(file)
        if url:
            print(f"## {file.stem}\n\n```text\n{url}\n```\n")
        else:
            failed += 1
            print(f"<!-- 未能识别: {file.name} -->", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
