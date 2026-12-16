# 光遇身高与装扮 VitePress 文档站 🧚

[![GitHub - koishi插件仓库](https://img.shields.io/badge/GitHub-koishi插件仓库-5546a3?logo=github&style=for-the-badge&labelColor=181717)](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query)
[![Gitee - koishi插件仓库](https://img.shields.io/badge/Gitee-koishi插件仓库-5546a3?logo=gitee&style=for-the-badge&labelColor=C71D23)](https://gitee.com/vincent-zyu/koishi-plugin-skykid-height-cosmetic-query)
<br>
[![GitHub - 在线页面前端仓库](https://img.shields.io/badge/GitHub-在线页面前端仓库-646cff?logo=github&style=for-the-badge&labelColor=181717)](https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page)
[![Gitee - 在线页面前端仓库](https://img.shields.io/badge/Gitee-在线页面前端仓库-646cff?logo=gitee&style=for-the-badge&labelColor=C71D23)](https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-query-vitepress-doc-page)

![VitePress](https://img.shields.io/badge/VitePress-1.6-646cff?logo=vitepress&logoColor=white)
![Vue](https://img.shields.io/badge/Vue-3.5-42b883?logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node-%3E%3D18-339933?logo=nodedotjs&logoColor=white)
![jsQR](https://img.shields.io/badge/jsQR-1.4-4f6ef7)
![LZ4](https://img.shields.io/badge/LZ4-浏览器本地解压-15a6b8)

VitePress 交互式文档站：光遇离线扫码链接 / 二维码本地解析，支持身高与体型计算、装扮展示、可选 API 装扮图标，以及三种结果风格即时切换。

- 🌐 **线上文档站 (GitHub Pages)**: [https://vincentzyuapps.github.io/skykid-height-cosmetic-image-query-vitepress-doc-page/](https://vincentzyuapps.github.io/skykid-height-cosmetic-image-query-vitepress-doc-page/)
- 📦 **配套 Koishi 插件**: [koishi-plugin-skykid-height-cosmetic-query](https://github.com/VincentZyuApps/koishi-plugin-skykid-height-cosmetic-query)
- 🔒 **默认纯浏览器本地解析**: API 开关默认关闭，二维码识别、Base64URL 解码、LZ4 解压与身高计算全部在本地完成，不上传二维码或链接。
- 🎨 **三种结果风格**: 内置 `VitePress` / `LXGW` / `Apple` 风格即时切换，可选从公开出图 API 加载装扮图标。

---

## 📸 站点预览

### 🏠 首页
[![首页预览](preview/homepage.png)](https://vincentzyuapps.github.io/skykid-height-cosmetic-image-query-vitepress-doc-page/)

### 🔍 身高装扮查询
[![身高装扮查询预览](preview/query.png)](https://vincentzyuapps.github.io/skykid-height-cosmetic-image-query-vitepress-doc-page/docs/query)

### 📱 获取外观二维码教程
[![获取外观二维码教程预览](preview/tutorial.png)](https://vincentzyuapps.github.io/skykid-height-cosmetic-image-query-vitepress-doc-page/docs/tutorial)

---

## 本地运行（默认端口 61216）

```bash
yarn install
yarn dev      # http://localhost:61216/skykid-height-cosmetic-image-query-vitepress-doc-page/
```

## 构建 / 预览

```bash
yarn build
yarn preview
```

## 部署

推送到 `main` 分支后由 `.github/workflows/pages.yml` 自动构建并部署到 GitHub Pages。
