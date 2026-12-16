# 🌌 生态项目

围绕光遇身高与装扮查询，这套工具由四个互补的开源项目组成：

| 项目 | 作用 | 仓库 |
| :--- | :--- | :--- |
| 🌌 **FastAPI 出图服务** | 提供身高装扮出图、装扮缩略图与名称解析 API | [GitHub](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api) / [Gitee](https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-draw-api) |
| 🔭 **WinUI & WebUI 模型查看器** | 桌面端与网页端的角色模型 / 装扮预览工具 | [GitHub](https://github.com/VincentZyuApps/SkyModelViewerWinuiAndWebui) / [Gitee](https://gitee.com/vincent-zyu/SkyModelViewerWinuiAndWebui) |
| 🤖 **Koishi 插件** | 在 QQ 机器人中查询身高与装扮 | [GitHub](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query) / [Gitee](https://gitee.com/vincent-zyu/koishi-plugin-skykid-height-cosmetic-query) |
| 📚 **VitePress 文档页** | 本站：离线扫码解析、教程与 API 文档 | [GitHub](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page) / [Gitee](https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-query-vitepress-doc-page) |

## 🌌 FastAPI 出图服务

项目地址：[GitHub](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api) · [Gitee](https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-draw-api)

`skykid-height-cosmetic-image-draw-api` 是整套生态的后端核心，基于 FastAPI + Pillow，负责：

- 根据身高、体型参数渲染带背景的装扮图片；
- 按装扮部位与 ID 返回缩略图；
- 批量解析装扮名称；
- 通过仓库自带的 CLI / PyQt 图形工具维护客户端更新后的装扮映射。

完整接口参数与多语言调用示例见 [📖 API 接口文档](/docs/api)。

> 💡 图方便可以直接调用作者的公开 API，建议走 CF 线路（有缓存）；有能力的话更建议自行部署 API 自用。
>
> - 生产主线（推荐 / Cloudflare 保护）：`https://cf-skykid-height-cosmetic-image.vincentzyu233.cn`
> - 国内备用（直连低延迟）：`https://skykid-height-cosmetic-image.vincentzyu233.cn`
>
> 自行部署方式、配置文件说明与 CLI / UI 工具用法见仓库 README。

## 🔭 WinUI & WebUI 模型查看器

项目地址：[GitHub](https://github.com/VincentZyuApps/SkyModelViewerWinuiAndWebui) · [Gitee](https://gitee.com/vincent-zyu/SkyModelViewerWinuiAndWebui)

`SkyModelViewerWinuiAndWebui` 提供 Windows 桌面端（WinUI 3）与网页端（WebUI）两套界面，用于查看光遇角色模型、装扮与身高效果，并保持双端界面一致。可在 [Releases](https://github.com/VincentZyuApps/SkyModelViewerWinuiAndWebui/releases) 下载最新安装包或压缩包，也可以直接访问在线 WebUI 体验。

## 🤖 Koishi 插件

项目地址：[GitHub](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query) · [Gitee](https://gitee.com/vincent-zyu/koishi-plugin-skykid-height-cosmetic-query)

`koishi-plugin-skykid-height-cosmetic-query` 将查询能力接入 Koishi QQ 机器人，支持离线扫码链接 / 二维码解析与出图 API 调用，详细用法见 [🤖 Koishi 插件手册](/docs/koishi-plugin)。

## 💬 问题反馈与贡献

如果发现装扮中文翻译、Logo / 装扮图标显示不准确或错误，或新物品还没来得及更新，以及其他使用问题，欢迎提交 Issue 或 Pull Request：

- [FastAPI 出图服务 Issues](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api/issues) / [Pull Requests](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-draw-api/pulls)
- [WinUI & WebUI 模型查看器 Issues](https://github.com/VincentZyuApps/SkyModelViewerWinuiAndWebui/issues) / [Pull Requests](https://github.com/VincentZyuApps/SkyModelViewerWinuiAndWebui/pulls)
- [Koishi 插件 Issues](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query/issues) / [Pull Requests](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query/pulls)
- [VitePress 文档页 Issues](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page/issues) / [Pull Requests](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page/pulls)
