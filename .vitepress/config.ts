import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

const base = '/skykid-height-cosmetic-image-query-vitepress-doc-page/'
const repoRoot = fileURLToPath(new URL('..', import.meta.url))

const buildTime = new Date()

const buildStamp = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})
  .format(buildTime)
  .replace(/[-:]/g, '')
  .replace(' ', '_')

function readGitValue(args: string[]) {
  try {
    return execFileSync('git', ['-C', repoRoot, ...args], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {
    return ''
  }
}

const lastCommitTime =
  process.env.LAST_COMMIT_TIME?.trim() || readGitValue(['log', '-1', '--format=%cI'])
const lastCommitSha =
  process.env.LAST_COMMIT_SHA?.trim() || readGitValue(['rev-parse', '--short', 'HEAD'])

export default defineConfig({
  srcDir: './pages',
  title: '光遇身高与装扮查询',
  description: '光遇离线扫码链接与二维码本地解析，支持身高计算、装扮展示与 API 文档',
  lang: 'zh-CN',
  base,
  cleanUrls: true,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: `${base}favicon.png?v=${buildStamp}` }],
  ],
  themeConfig: {
    logo: {
      light: '/logo.png',
      dark: '/logo.png',
      alt: '光遇身高与装扮查询',
    },
    nav: [
      {
        text: '🛠️ 在线查询工具',
        items: [
          { text: '🔍 身高装扮查询', link: '/docs/query' },
          { text: '🐍 二维码批量解析脚本', link: '/docs/qrcode-script' },
          { text: '📱 获取外观二维码教程', link: '/docs/tutorial' },
        ],
      },
      {
        text: '📚 开发与生态',
        items: [
          { text: '📖 API 接口文档', link: '/docs/api' },
          { text: '🌌 生态项目', link: '/docs/ecosystem' },
          { text: '🤖 Koishi 插件手册', link: '/docs/koishi-plugin' },
          { text: '🐧 使用 QQ Bot', link: '/docs/qqbot' },
        ],
      },
      {
        text: '💬 交流反馈',
        items: [
          { text: '👥 QQ 群', link: '/docs/qq-group' },
        ],
      },
    ],
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/VincentZyuApps/skykid-height-cosmetic-image-query-vitepress-doc-page',
        ariaLabel: 'GitHub',
      },
      {
        icon: {
          svg: '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Gitee</title><path d="M11.984 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.016 0zm6.09 5.333c.328 0 .593.266.592.593v1.482a.594.594 0 0 1-.593.592H9.777c-.982 0-1.778.796-1.778 1.778v5.63c0 .327.266.592.593.592h5.63c.982 0 1.778-.796 1.778-1.778v-.296a.593.593 0 0 0-.592-.593h-4.15a.592.592 0 0 1-.592-.592v-1.482a.593.593 0 0 1 .593-.592h6.815c.327 0 .593.265.593.592v3.408a4 4 0 0 1-4 4H5.926a.593.593 0 0 1-.593-.593V9.778a4.444 4.444 0 0 1 4.445-4.444h8.296Z"/></svg>',
        },
        link: 'https://gitee.com/vincent-zyu/skykid-height-cosmetic-image-query-vitepress-doc-page',
        ariaLabel: 'Gitee',
      },
    ],
    sidebar: {
      '/docs/': [
        {
          text: '🛠️ 在线查询工具',
          items: [
            { text: '🔍 身高装扮查询', link: '/docs/query' },
            { text: '🐍 二维码批量解析脚本', link: '/docs/qrcode-script' },
            { text: '📱 获取外观二维码教程', link: '/docs/tutorial' },
          ],
        },
        {
          text: '📚 开发与生态',
          items: [
            { text: '📖 API 接口文档', link: '/docs/api' },
            { text: '🌌 生态项目', link: '/docs/ecosystem' },
            { text: '🤖 Koishi 插件手册', link: '/docs/koishi-plugin' },
            { text: '🐧 使用 QQ Bot', link: '/docs/qqbot' },
          ],
        },
        {
          text: '💬 交流反馈',
          items: [
            { text: '👥 QQ 群', link: '/docs/qq-group' },
          ],
        },
      ],
    },
    outline: { level: [2, 3], label: '本页目录' },
    search: { provider: 'local' },
  },
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPNavBarTitle\.vue$/,
          replacement: fileURLToPath(new URL('./theme/VPNavBarTitle.vue', import.meta.url)),
        },
      ],
    },
    define: {
      __BUILD_STAMP__: JSON.stringify(buildStamp),
      __BUILD_TIME__: JSON.stringify(buildTime.toISOString()),
      __LAST_COMMIT_TIME__: JSON.stringify(lastCommitTime),
      __LAST_COMMIT_SHA__: JSON.stringify(lastCommitSha),
    },
  },
})
