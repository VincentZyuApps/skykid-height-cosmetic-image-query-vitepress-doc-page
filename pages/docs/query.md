---
title: 身高装扮查询
aside: false
outline: false
class: query-page
---

# 🔍 身高装扮查询

粘贴《光·遇》国服的离线扫码链接（`https://sky.thatg.co/o=...`）或直接粘贴二维码图片，即可在浏览器本地解析身高、体型与装扮信息。

<script setup>
import SkykidQuery from '../../components/SkykidQuery.vue'
</script>

<ClientOnly>
  <SkykidQuery />
</ClientOnly>

## 📝 使用说明

1. **纯本地解析（默认）**：顶部“API 装扮图标”开关默认关闭。此时二维码识别、Base64URL 解码、LZ4 解压、JSON 解析和身高计算全部在浏览器本地完成，不会上传图片或链接，也不会请求 API；复杂图片会按需加载本站托管的本地识别组件，不会访问第三方服务。
2. **粘贴二维码图片**：可以直接复制游戏内二维码截图，在文本框中按 `Ctrl+V` / `⌘V` 粘贴，或点击 **📋 粘贴二维码图片** 按钮读取剪贴板图片。
3. **API 装扮图标（可选）**：打开顶部开关后，会在本地解析结果的基础上额外从公开出图 API 加载每个装扮的单品图标并显示，可切换“国内直连 / CF 线路”。图标加载失败会自动隐藏，不影响本地解析结果。
4. **三种结果风格**：结果卡片支持 **VitePress / LXGW / Apple** 三种风格即时切换。

::: tip 还没有二维码？
可以参考 [获取外观二维码教程](/docs/tutorial) 在游戏内获取「线下活动外观二维码」并截图。
:::

::: tip 关于好友码
网页版仅支持离线扫码链接和二维码图片的本地解析，不接入第三方好友码查询接口。Koishi 插件原好友码联网查询 API 也已失效，详情请参考 [Koishi 插件](/docs/koishi-plugin)。
:::
