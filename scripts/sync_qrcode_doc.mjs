import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const sourcePath = path.join(root, 'test', '国服账号', 'qrcode', 'scripts', 'decode_qrcode.py')
const pagePath = path.join(root, 'pages', 'docs', 'qrcode-script.md')

if (!existsSync(sourcePath)) {
  console.error(`未找到二维码解析脚本源码: ${sourcePath}`)
  process.exit(1)
}

const source = readFileSync(sourcePath, 'utf8').replace(/\r\n/g, '\n')
const fence = '`'.repeat(Math.max(3, ...[...source.matchAll(/`+/g)].map((match) => match[0].length + 1)))

const page = `---
title: 二维码批量解析脚本
---

# 🐍 二维码批量解析脚本

这是一个基于 \`uv\` 与 \`zxing-cpp\` 的本地二维码批量解析脚本，用于一次识别多张《光·遇》截图中的离线扫码链接，并将结果以 Markdown 输出到终端。

## ✨ 功能说明

- 读取本地图片或图片目录，支持 \`.png\` / \`.jpg\` / \`.jpeg\` / \`.webp\` / \`.bmp\`。
- 完全在本地完成解码，不会上传图片，也不依赖任何网络查询接口。
- 输出 \`## 图片名\` 与 \`text\` 代码块形式的扫码链接，方便手动整理到 Markdown 文档。
- 脚本内部不硬编码任何二维码图片路径或 URL，所有输入都通过绝对路径参数传入。

## ⚡ 使用 uv 运行

脚本顶部已使用 PEP 723 内联元数据声明依赖，\`uv run\` 会自动创建临时环境并安装依赖，无需手动执行 \`pip install\` 或创建虚拟环境。

安装 \`uv\` 后，在仓库根目录执行：

\`\`\`bash
uv run test/国服账号/qrcode/scripts/decode_qrcode.py --path "<二维码图片或目录的绝对路径>"
\`\`\`

Windows PowerShell 示例（请替换为你的真实绝对路径）：

\`\`\`powershell
# 批量识别目录
uv run .\\test\\国服账号\\qrcode\\scripts\\decode_qrcode.py --path "G:\\path\\to\\qrcode\\images"

# 只识别单张图片
uv run .\\test\\国服账号\\qrcode\\scripts\\decode_qrcode.py --path "G:\\path\\to\\qrcode.png"
\`\`\`

> 首次运行会自动下载 \`pillow\` 与 \`zxing-cpp\`。如果本地网络访问 PyPI 较慢，可临时为当前终端设置 \`HTTP_PROXY\` / \`HTTPS_PROXY\` 后重试。

## 📝 参数说明

- \`--path\`：必填，必须是本机绝对路径，可指向单张图片或包含多张图片的目录。
- 目录模式下按文件名排序依次识别所有支持的图片。
- 结果输出到标准输出；无法识别的文件会输出到标准错误并返回非零退出码。

## 📄 完整脚本源码

${fence}python
${source.replace(/\n$/, '')}
${fence}
`

if (process.argv.includes('--check')) {
  const current = existsSync(pagePath) ? readFileSync(pagePath, 'utf8').replace(/\r\n/g, '\n') : ''
  if (current !== page) {
    console.error(`页面内容不是最新，请运行 yarn sync:qrcode-doc: ${pagePath}`)
    process.exit(1)
  }
  console.log('✅ 二维码脚本页面已是最新')
} else {
  writeFileSync(pagePath, page, 'utf8')
  console.log(`✅ 已同步二维码脚本页面: ${path.relative(root, pagePath)}`)
}
