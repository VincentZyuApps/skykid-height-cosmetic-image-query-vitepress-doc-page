# 🌌 生态项目

围绕光遇身高与装扮查询，这套工具由四个互补的开源项目组成：

| 项目 | 作用 | 仓库 |
| :--- | :--- | :--- |
| 🌌 **FastAPI 出图服务套件** | 提供身高装扮出图、装扮缩略图与名称解析 API | [GitHub](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api) / [Gitee](https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-draw-api) |
| 🔭 **WinUI & WebUI 模型查看器** | 桌面端与网页端的角色模型 / 装扮预览工具 | [GitHub](https://github.com/that-sky-project/ThatSkyModelViewerWinuiAndWebui) / [Gitee](https://gitee.com/vincent-zyu/ThatSkyModelViewerWinuiAndWebui) |
| 🤖 **Koishi 插件** | 在 QQ 机器人中查询身高与装扮 | [GitHub](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query) / [Gitee](https://gitee.com/vincent-zyu/koishi-plugin-skykid-height-cosmetic-query) |
| 📚 **VitePress 文档页** | 本站：离线扫码解析、教程与 API 文档 | [GitHub](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page) / [Gitee](https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-query-vitepress-doc-page) |

## 🌌 FastAPI 出图服务套件

项目地址：[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white&style=flat-square)](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api) · [![Gitee](https://img.shields.io/badge/Gitee-C71D23?logo=gitee&logoColor=white&style=flat-square)](https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-draw-api)

**技术栈：** ![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white&style=flat-square) ![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-009688?logo=fastapi&logoColor=white&style=flat-square) ![Pillow](https://img.shields.io/badge/Pillow-10.4%2B-3776AB?logo=python&logoColor=white&style=flat-square) ![PyQt6](https://img.shields.io/badge/PyQt6-6.7%2B-41CD52?logo=qt&logoColor=white&style=flat-square) ![uv](https://img.shields.io/badge/uv-managed-DE5FE9?logo=uv&logoColor=white&style=flat-square)

`skykid-height-cosmetic-image-draw-api` 是整套生态的后端核心，基于 FastAPI + Pillow，负责：

- 根据身高、体型参数渲染带背景的装扮图片；
- 按装扮部位与 ID 返回缩略图；
- 批量解析装扮名称；
- 通过仓库自带的 CLI / PyQt 图形工具维护客户端更新后的装扮映射。

![FastAPI 出图服务套件预览：光崽档案效果图](/ecosystem/fastapi-render.png)

查询页支持自建 FastAPI。选择「自定义」并应用服务根地址，查名与取图会使用同一个后端。完整接口参数与多语言调用示例见 [📖 API 接口文档](/docs/api)。

> 💡 图方便可以直接调用作者的公开 API，建议走 CF 线路（有缓存）；有能力的话更建议自行部署 API 自用。
>
> - 生产主线（推荐 / Cloudflare 保护）：`https://cf-skykid-height-cosmetic-image.vincentzyu233.cn`
> - 国内备用（直连低延迟）：`https://skykid-height-cosmetic-image.vincentzyu233.cn`
>
> 自行部署方式、配置文件说明与 CLI / UI 工具用法见仓库 README。

## 🔭 WinUI & WebUI 模型查看器

项目地址：[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white&style=flat-square)](https://github.com/that-sky-project/ThatSkyModelViewerWinuiAndWebui) · [![Gitee](https://img.shields.io/badge/Gitee-C71D23?logo=gitee&logoColor=white&style=flat-square)](https://gitee.com/vincent-zyu/ThatSkyModelViewerWinuiAndWebui)

**技术栈：** ![C#](https://img.shields.io/badge/C%23-.NET%2010-512BD4?logo=dotnet&logoColor=white&style=flat-square) ![WinUI](https://img.shields.io/badge/WinUI-3-0078D4?logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iI0YyNTAyMiIgZD0iTTEgMWgxMHYxMEgxeiIvPjxwYXRoIGZpbGw9IiM3RkJBMDAiIGQ9Ik0xMyAxaDEwdjEwSDEzeiIvPjxwYXRoIGZpbGw9IiMwMEE0RUYiIGQ9Ik0xIDEzaDEwdjEwSDF6Ii8+PHBhdGggZmlsbD0iI0ZGQjkwMCIgZD0iTTEzIDEzaDEwdjEwSDEzeiIvPjwvc3ZnPg%3D%3D&style=flat-square) ![Three.js](https://img.shields.io/badge/Three.js-r185-000000?logo=threedotjs&logoColor=white&style=flat-square) ![WebGL](https://img.shields.io/badge/WebGL-2.0-990000?logo=webgl&logoColor=white&style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white&style=flat-square) ![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?logo=vite&logoColor=white&style=flat-square)

`ThatSkyModelViewerWinuiAndWebui` 提供 Windows 桌面端（WinUI 3）与网页端（WebUI）两套界面，用于查看光遇角色模型、装扮与身高效果，并保持双端界面一致。可在 [Releases](https://github.com/that-sky-project/ThatSkyModelViewerWinuiAndWebui/releases) 下载最新安装包或压缩包，也可以直接访问在线 WebUI 体验。

![WinUI & WebUI 模型查看器预览：彩虹斗篷三栏对比](/ecosystem/model-viewer.png)

## 🤖 Koishi 插件

项目地址：[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white&style=flat-square)](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query) · [![Gitee](https://img.shields.io/badge/Gitee-C71D23?logo=gitee&logoColor=white&style=flat-square)](https://gitee.com/vincent-zyu/koishi-plugin-skykid-height-cosmetic-query)

**技术栈：** ![Koishi](https://img.shields.io/badge/Koishi-4.18%2B-5546A3?logo=data%3Aimage%2Fpng%3Bbase64%2CiVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAABU0lEQVR42p2UQSsFYRSGnxnqLuytKWKpKFkQNsS%2FsOHPWPADLCmxU5S7UzYWNrJR7lYiRF2FeWzOMKZ7mXHqNNP5vvP2nu%2B850CY2lP4X1K31ZbaDm%2BpO%2Bpyp5wfAXVEPfRvO1JHf4AVQGbUh7j4EZ4VkrNCXPVRnf3CUBN1SH2KC28VGOV3ntRhNclZHdcAKYM11QR1oVBOXctzFlNgBTC8qmXxPQEegbVeYApIgJT6tg%2F0AdMp0B%2FBpCabK2AAmAAa%2F2GRBft1oBFPkqTAba7LCiAfQC9wClwAY1HJHepuiO29Yrsf1Dn1uiDU3RTYCtTkl1Leg8k9MB4NGgReI28rV3azgyCz0og01Xl1Uz1QX8uCTELm3UbkTF1VJ9Wr0tn3iBSGdjYG0XivE3VN3VD31PM4a3cc2tIGGI0VkTO7rLxGuiy25ejmjfqsvkSXui62TxaK03td4FXTAAAAAElFTkSuQmCC&logoColor=white&style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white&style=flat-square) ![Node.js](https://img.shields.io/badge/Node.js-runtime-339933?logo=nodedotjs&logoColor=white&style=flat-square) ![WebAssembly](https://img.shields.io/badge/WebAssembly-takumi--rs-654FF0?logo=webassembly&logoColor=white&style=flat-square) ![jsQR](https://img.shields.io/badge/jsQR-1.4-4f6ef7?logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGg4djhIMHpNMiAydjRoNFYyek0yIDRoNHYySDJ6TTE2IDBoOHY4aC04ek0xOCAydjRoNFYyek0xOCA0aDR2MmgtNHpNMCAxNmg4djhIMHpNMiAxOHY0aDR2LTR6TTIgMjBoNHYySDJ6TTEyIDJoMnYyaC0yek0xNCA0aDJ2MmgtMnpNMTIgNmgydjJoLTJ6TTE2IDhoMnYyaC0yek04IDEyaDJ2Mkg4ek0xMiAxMmgydjJoLTJ6TTE2IDEyaDJ2MmgtMnpNMjAgMTJoMnYyaC0yek04IDE2aDJ2Mkg4ek0xMiAxNmgydjJoLTJ6TTE2IDE2aDJ2MmgtMnpNMjAgMTZoMnYyaC0yek04IDIwaDJ2Mkg4ek0xMiAyMGgydjJoLTJ6TTE2IDIwaDJ2MmgtMnpNMjAgMjBoMnYyaC0yeiIvPjwvc3ZnPg%3D%3D&style=flat-square)

`koishi-plugin-skykid-height-cosmetic-query` 将查询能力接入 Koishi QQ 机器人，支持离线扫码链接 / 二维码解析与出图 API 调用，详细用法见 [🤖 Koishi 插件手册](/docs/koishi-plugin)。

![Koishi 插件出图预览：光崽身高装扮查询卡片](/ecosystem/koishi-plugin.png)

## 📚 VitePress 文档页

项目地址：[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white&style=flat-square)](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page) / [![Gitee](https://img.shields.io/badge/Gitee-C71D23?logo=gitee&logoColor=white&style=flat-square)](https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-query-vitepress-doc-page)

**技术栈：** ![VitePress](https://img.shields.io/badge/VitePress-1.6-646CFF?logo=vitepress&logoColor=white&style=flat-square) ![Vue](https://img.shields.io/badge/Vue-3.5-42B883?logo=vuedotjs&logoColor=white&style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white&style=flat-square) ![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-339933?logo=nodedotjs&logoColor=white&style=flat-square) ![WebAssembly](https://img.shields.io/badge/WebAssembly-zxing--wasm-654FF0?logo=webassembly&logoColor=white&style=flat-square) ![jsQR](https://img.shields.io/badge/jsQR-1.4-4f6ef7?logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgMGg4djhIMHpNMiAydjRoNFYyek0yIDRoNHYySDJ6TTE2IDBoOHY4aC04ek0xOCAydjRoNFYyek0xOCA0aDR2MmgtNHpNMCAxNmg4djhIMHpNMiAxOHY0aDR2LTR6TTIgMjBoNHYySDJ6TTEyIDJoMnYyaC0yek0xNCA0aDJ2MmgtMnpNMTIgNmgydjJoLTJ6TTE2IDhoMnYyaC0yek04IDEyaDJ2Mkg4ek0xMiAxMmgydjJoLTJ6TTE2IDEyaDJ2MmgtMnpNMjAgMTJoMnYyaC0yek04IDE2aDJ2Mkg4ek0xMiAxNmgydjJoLTJ6TTE2IDE2aDJ2MmgtMnpNMjAgMTZoMnYyaC0yek04IDIwaDJ2Mkg4ek0xMiAyMGgydjJoLTJ6TTE2IDIwaDJ2MmgtMnpNMjAgMjBoMnYyaC0yeiIvPjwvc3ZnPg%3D%3D&style=flat-square)

本站基于 VitePress 构建，提供离线扫码链接 / 二维码本地解析、身高与体型计算、装扮展示与教程文档。

![VitePress 文档页预览：身高装扮查询界面](/ecosystem/vitepress-query.png)

## 💬 问题反馈与贡献

如果发现装扮中文翻译、Logo / 装扮图标显示不准确或错误，或新物品还没来得及更新，以及其他使用问题，欢迎提交 Issue 或 Pull Request：

- [FastAPI 出图服务套件 Issues](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api/issues) / [Pull Requests](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api/pulls)
- [WinUI & WebUI 模型查看器 Issues](https://github.com/that-sky-project/ThatSkyModelViewerWinuiAndWebui/issues) / [Pull Requests](https://github.com/that-sky-project/ThatSkyModelViewerWinuiAndWebui/pulls)
- [Koishi 插件 Issues](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query/issues) / [Pull Requests](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query/pulls)
- [VitePress 文档页 Issues](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page/issues) / [Pull Requests](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page/pulls)
