# 🤖 Koishi 插件介绍

[`koishi-plugin-skykid-height-cosmetic-query`](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query) 是一个 Koishi 聊天机器人插件，用于查询《光·遇》国服玩家的身高与装扮信息，支持离线扫码链接与二维码图片的本地解析，以及多种输出风格。

<div class="badge-row">
  <a href="https://www.npmjs.com/package/koishi-plugin-skykid-height-cosmetic-query" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/npm/v/koishi-plugin-skykid-height-cosmetic-query?style=flat-square" alt="npm" /></a>
  <a href="https://npm-stat.com/charts.html?package=koishi-plugin-skykid-height-cosmetic-query" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/npm/dm/koishi-plugin-skykid-height-cosmetic-query?style=flat-square" alt="npm downloads" /></a>
</div>

<div class="badge-row">
  <a href="https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/GitHub-仓库主页-181717?logo=github&style=flat-square" alt="GitHub" /></a>
  <a href="https://gitee.com/vincent-zyu/koishi-plugin-skykid-height-cosmetic-query" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Gitee-仓库主页-C71D23?logo=gitee&style=flat-square" alt="Gitee" /></a>
</div>

<div class="badge-row">
  <a href="https://forum.koishi.xyz/t/topic/13891" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Koishi%20Forum-13891-5546A3?logo=data%3Aimage%2Fpng%3Bbase64%2CiVBORw0KGgoAAAANSUhEUgAAABIAAAASCAYAAABWzo5XAAABU0lEQVR42p2UQSsFYRSGnxnqLuytKWKpKFkQNsS%2FsOHPWPADLCmxU5S7UzYWNrJR7lYiRF2FeWzOMKZ7mXHqNNP5vvP2nu%2B850CY2lP4X1K31ZbaDm%2BpO%2Bpyp5wfAXVEPfRvO1JHf4AVQGbUh7j4EZ4VkrNCXPVRnf3CUBN1SH2KC28VGOV3ntRhNclZHdcAKYM11QR1oVBOXctzFlNgBTC8qmXxPQEegbVeYApIgJT6tg%2F0AdMp0B%2FBpCabK2AAmAAa%2F2GRBft1oBFPkqTAba7LCiAfQC9wClwAY1HJHepuiO29Yrsf1Dn1uiDU3RTYCtTkl1Leg8k9MB4NGgReI28rV3azgyCz0og01Xl1Uz1QX8uCTELm3UbkTF1VJ9Wr0tn3iBSGdjYG0XivE3VN3VD31PM4a3cc2tIGGI0VkTO7rLxGuiy25ejmjfqsvkSXui62TxaK03td4FXTAAAAAElFTkSuQmCC&logoColor=white&style=flat-square" alt="Koishi Forum" /></a>
</div>

## ✨ 功能特性

- 🔗 **离线扫码链接解析**：识别 `https://sky.thatg.co/o=...`，本地 Base64URL 解码 + LZ4 解压，不消耗好友码。
- 📷 **二维码图片识别**：直接发送游戏内“线下活动外观二维码”截图，自动识别其中的离线链接。
- 📏 **身高与体型计算**：输出当前身高、体型值 s、身高值 h、最高/最矮身高。
- 🎒 **装扮信息解析**：展示裤子、发型、面具、斗篷、项链、鞋子、头饰、脸饰、背饰、角饰等槽位。
- 🖼️ **多种输出方式**：纯文本、合并转发、Puppeteer 出图、Takumi wasm 出图、远程 API 出图、QQ 官方 Bot Markdown。

从 0.3.0-beta.9 起，七种输出共享扫码得到的装扮 ID。六种附加封面和 QQ Markdown 输出默认开启。普通消息直接发送图片。QQ Markdown 的本地图和封面需要 Koishi 公网托管，`qqMarkdownEmbedApiImageProxy` 控制主整图及单品图标的中转。自建部署可配置 `imageApiBaseUrl`，插件设置与网页线路彼此独立。

::: danger 关于好友码查询（API 已失效）
插件早期支持通过 `sky.cesgao.cn` 查询一次性好友码，但该上游 API 已经不可用（G 了）。作者后续考虑将插件内 `src/services/api` 相关源代码标记为弃用、直接移除，或自建类似效果的 API 替代。

请优先使用**离线扫码链接或二维码图片**，本地解析不依赖外部查询接口，也不会消耗好友码。
:::

## 📦 安装

在 Koishi 控制台「插件市场」或「依赖管理」搜索安装：

```bash
yarn add koishi-plugin-skykid-height-cosmetic-query
```

> 如果使用 Koishi 插件市场或 WebUI，也可直接搜索 `skykid-height-cosmetic-query` 安装。

## 📜 指令一览

默认前缀为 `测身高`，默认前缀别名包括 `查询光崽身高装扮`、`查询光崽身高`、`查询光崽装扮`、`查询身高`、`查询装扮`。

| 指令 | 说明 |
| :--- | :--- |
| `测身高` | 打开帮助菜单 |
| `测身高.帮助` | 查看帮助 |
| `测身高.pptr 【链接/二维码】` | Puppeteer 浏览器截图出图 |
| `测身高.text 【链接/二维码】` | 纯文本结果 |
| `测身高.forward 【链接/二维码】` | OneBot 合并转发 |
| `测身高.takumi 【链接/二维码】` | Takumi wasm 极速出图 |
| `测身高.api 【链接/二维码】` | 调用远程/pillow 出图 API |
| `测身高.md-style 【链接/二维码】` | QQ 官方 Bot Markdown 格式风格 |
| `测身高.md-table 【链接/二维码】` | QQ 官方 Bot Markdown 表格 |

## 🚀 简单使用

```text
测身高.pptr https://sky.thatg.co/o=...
测身高.text https://sky.thatg.co/o=...
```

也可以直接发送二维码截图，或先发送指令等待机器人提示后再发送链接/图片。

### 🧪 测试模式

所有查询命令支持 `--dry` / `--dryrun`，不请求后端，仅使用假数据测试文字或图片样式：

```text
测身高.pptr --dryrun
测身高.text --dry
测身高.forward --dryrun
测身高.takumi --dryrun
测身高.api --dryrun
测身高.md-style --dryrun
测身高.md-table --dryrun
```

## 📱 线下活动外观二维码获取指引

若没有生成好友码（或好友码接口失效），可在游戏内直接获取“线下活动外观二维码”并发送给机器人识别测算：

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query@main/docs/images/help/offline-qrcode/index.compact.png" width="600" alt="线下活动外观二维码获取指引">
</p>

> 提示：截图中的设置 UI 包含较多英文是因为截取指引时测试设备的系统语言设置为了英文，实际流程完全来源于《光·遇》国服客户端。
>
> 也可以查看本站的图文版教程：[获取外观二维码教程](/docs/tutorial)。

## 🖼️ 效果预览

### 🎨 外部 Pillow 后端出图（`.api`）

<img src="https://cdn.jsdelivr.net/gh/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query@main/docs/images/preview/live/preview.live.api.png" width="600" alt="API 出图预览">

### 🖥️ Puppeteer 浏览器截图出图（`.pptr`）

<img src="https://cdn.jsdelivr.net/gh/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query@main/docs/images/preview/live/preview.live.pptr.png" width="600" alt="Puppeteer 出图预览">

### 📄 纯文本输出（`.text`）

<img src="https://cdn.jsdelivr.net/gh/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query@main/docs/images/preview/live/preview.live.text.png" width="500" alt="纯文本预览">

## 🔗 相关链接

- [GitHub 仓库](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query)
- [Gitee 仓库](https://gitee.com/vincent-zyu/koishi-plugin-skykid-height-cosmetic-query)
- [Koishi 论坛发布帖](https://forum.koishi.xyz/t/topic/13891)
- [公开 API 文档](/docs/api)
- [加入 QQ 群](/docs/qq-group)
