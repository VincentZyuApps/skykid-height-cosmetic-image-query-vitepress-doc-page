---
title: 二维码批量解析脚本
---

# 🐍 二维码批量解析脚本

这是一个基于 `uv` 与 `zxing-cpp` 的本地二维码批量解析脚本，用于一次识别多张《光·遇》截图中的离线扫码链接，并将结果以 Markdown 输出到终端。

## ✨ 功能说明

- 读取本地图片或图片目录，支持 `.png` / `.jpg` / `.jpeg` / `.webp` / `.bmp`。
- 完全在本地完成解码，不会上传图片，也不依赖任何网络查询接口。
- 输出 `## 图片名` 与 `text` 代码块形式的扫码链接，方便手动整理到 Markdown 文档。
- 脚本内部不硬编码任何二维码图片路径或 URL，所有输入都通过绝对路径参数传入。

## ⚡ 使用 uv 运行

脚本顶部已使用 PEP 723 内联元数据声明依赖，`uv run` 会自动创建临时环境并安装依赖，无需手动执行 `pip install` 或创建虚拟环境。

获取脚本有三种方式，任选其一：

1. **git clone 整个源码仓库**：

   ```bash
   git clone https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page.git
   # 或 Gitee 镜像
   git clone https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-query-vitepress-doc-page.git
   ```

2. **直接去 GitHub 或 Gitee 查看并下载脚本**：[GitHub](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page/blob/main/test/%E5%9B%BD%E6%9C%8D%E8%B4%A6%E5%8F%B7/qrcode/scripts/decode_qrcode.py) / [Gitee](https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-query-vitepress-doc-page/blob/main/test/%E5%9B%BD%E6%9C%8D%E8%B4%A6%E5%8F%B7/qrcode/scripts/decode_qrcode.py)。

3. **直接复制下方完整脚本，在本地创建文件**：复制「📄 完整脚本源码」中的内容并保存为 `decode_qrcode.py`。

安装 `uv`：可参考 [uv 官方安装文档](https://docs.astral.sh/uv/getting-started/installation/)，国内网络环境也可以使用 [Gitee 安装脚本镜像](https://gitee.com/wangnov/uv-custom/releases/tag/0.10.10)（`wangnov/uv-custom` `0.10.10`）。

先 `cd` 到脚本所在目录（例如克隆仓库后），然后运行：

```bash
cd skykid-height-cosmetic-image-query-vitepress-doc-page/test/国服账号/qrcode/scripts

uv run ./decode_qrcode.py --path "<二维码图片或目录的绝对路径>"
```

> 首次运行会自动下载 `pillow` 与 `zxing-cpp`。如果本地网络访问 PyPI 较慢，可临时为当前终端设置 `HTTP_PROXY` / `HTTPS_PROXY` 后重试。

## 📝 参数说明

- `--path`：必填，必须是本机绝对路径，可指向单张图片或包含多张图片的目录。
- 目录模式下按文件名排序依次识别所有支持的图片。
- 结果输出到标准输出；无法识别的文件会输出到标准错误并返回非零退出码。

## 📄 完整脚本源码

````python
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
````
